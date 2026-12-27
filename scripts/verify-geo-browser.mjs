import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const docs = "docs";
const port = 4177;
const origin = `http://127.0.0.1:${port}`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
};

function startServer() {
  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", origin);
    let filePath = normalize(join(docs, decodeURIComponent(url.pathname)));
    if (!filePath.startsWith(join(process.cwd(), docs)) && !filePath.startsWith(docs)) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }
    if (!existsSync(filePath)) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(filePath)] || "application/octet-stream" });
    res.end(readFileSync(filePath));
  });
  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

function geoPayload(spec) {
  return {
    success: true,
    country_code: spec.country,
    region: spec.region || "",
    region_code: spec.regionCode || "",
    city: spec.city || "",
  };
}

async function withPage(browser, { geo, userAgent, locale, path = "/", setup } = {}) {
  const context = await browser.newContext({
    userAgent: userAgent || "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    locale: locale || "en-US",
  });
  const consoleErrors = [];
  const page = await context.newPage();
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  await context.route(/https:\/\/(ipwho\.is|get\.geojs\.io)\//, async (route) => {
    if (!geo) {
      await route.abort();
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify(geoPayload(geo)),
    });
  });
  if (setup) await setup(page, context);
  await page.goto(`${origin}${path}`, { waitUntil: "networkidle" });
  return { context, page, consoleErrors };
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function expectPath(page, expected, label) {
  await page.waitForFunction(
    (wanted) => location.pathname === wanted || location.pathname === `${wanted}index.html`,
    expected,
    { timeout: 5000 }
  );
  const path = new URL(page.url()).pathname.replace(/\/index\.html$/, "/");
  assert(path === expected, `${label}: expected ${expected}, got ${path}`);
}

const results = [];

async function record(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`ok  ${name}`);
  } catch (error) {
    results.push({ name, ok: false, error: String(error) });
    console.error(`fail  ${name}: ${error}`);
  }
}

const server = await startServer();
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

try {
  const cases = [
    { name: "RO → /ro/", geo: { country: "RO" }, expect: "/ro/" },
    { name: "CH-VD → /fr/", geo: { country: "CH", region: "Canton de Vaud", regionCode: "VD", city: "Lausanne" }, expect: "/fr/" },
    { name: "CH-NE → /fr/", geo: { country: "CH", region: "Neuchâtel", regionCode: "NE", city: "Neuchâtel" }, expect: "/fr/" },
    { name: "CH-ZH → /de/", geo: { country: "CH", region: "Kanton Zurich", regionCode: "ZH", city: "Zurich" }, expect: "/de/" },
    { name: "CH-TI → /it/", geo: { country: "CH", region: "Ticino", regionCode: "TI", city: "Lugano" }, expect: "/it/" },
    { name: "DE → /de/", geo: { country: "DE" }, expect: "/de/" },
    { name: "GB → /", geo: { country: "GB" }, expect: "/" },
    { name: "US → /", geo: { country: "US" }, expect: "/" },
  ];

  for (const testCase of cases) {
    await record(testCase.name, async () => {
      const { context, page, consoleErrors } = await withPage(browser, { geo: testCase.geo });
      await expectPath(page, testCase.expect, testCase.name);
      const lang = await page.getAttribute("html", "lang");
      const expectedLang = testCase.expect === "/" ? "en" : testCase.expect.replaceAll("/", "");
      assert(lang === expectedLang, `${testCase.name}: html lang ${lang}`);
      assert(consoleErrors.length === 0, `${testCase.name}: console errors ${consoleErrors.join(" | ")}`);
      await context.close();
    });
  }

  await record("direct /fr/ stays French for a Romanian visitor", async () => {
    const { context, page, consoleErrors } = await withPage(browser, {
      geo: { country: "RO" },
      path: "/fr/",
    });
    await expectPath(page, "/fr/", "direct fr");
    assert(consoleErrors.length === 0, `direct fr console errors ${consoleErrors.join(" | ")}`);
    await context.close();
  });

  await record("Googlebot is not redirected", async () => {
    const { context, page } = await withPage(browser, {
      geo: { country: "RO" },
      userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    });
    await page.waitForTimeout(800);
    await expectPath(page, "/", "googlebot");
    await context.close();
  });

  await record("manual language switch persists over geography", async () => {
    const { context, page, consoleErrors } = await withPage(browser, { geo: { country: "RO" } });
    await expectPath(page, "/ro/", "manual start");
    await page.click('[data-lang="en"]');
    await expectPath(page, "/", "manual english");
    const pref = await page.evaluate(() => localStorage.getItem("site-lang-pref"));
    assert(pref === "en", `expected saved preference en, got ${pref}`);
    await page.goto(`${origin}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    await expectPath(page, "/", "preference persist");
    await page.click('[data-lang="de"]');
    await expectPath(page, "/de/", "manual german");
    const prefDe = await page.evaluate(() => localStorage.getItem("site-lang-pref"));
    assert(prefDe === "de", `expected saved preference de, got ${prefDe}`);
    await page.goto(`${origin}/`, { waitUntil: "networkidle" });
    await expectPath(page, "/de/", "german preference redirect");
    assert(consoleErrors.length === 0, `manual switch console errors ${consoleErrors.join(" | ")}`);
    await context.close();
  });

  await record("hash is preserved on geo redirect", async () => {
    const { context, page } = await withPage(browser, {
      geo: { country: "RO" },
      path: "/#contact",
    });
    await expectPath(page, "/ro/", "hash redirect");
    assert(page.url().includes("#contact"), `hash missing: ${page.url()}`);
    await context.close();
  });

  await record("live geo APIs are CORS-readable from the site origin", async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${origin}/gallery.html`, { waitUntil: "domcontentloaded" });
    const live = await page.evaluate(async () => {
      const read = async (url) => {
        const response = await fetch(url, { headers: { Accept: "application/json" } });
        const data = await response.json();
        return {
          ok: response.ok,
          status: response.status,
          country: data.country_code || data.country,
          region: data.region,
          regionCode: data.region_code,
          corsReadable: true,
        };
      };
      const primary = await read("https://ipwho.is/");
      const fallback = await read("https://get.geojs.io/v1/ip/geo.json");
      return { primary, fallback };
    });
    assert(live.fallback.ok && live.fallback.country, `geojs failed: ${JSON.stringify(live.fallback)}`);
    assert(
      live.primary.country || live.primary.status === 429,
      `ipwho.is was not CORS-readable: ${JSON.stringify(live.primary)}`
    );
    console.log("   live ipwho.is", live.primary);
    console.log("   live geojs", live.fallback);
    await context.close();
  });
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((item) => !item.ok);
if (failed.length) {
  console.error(`\n${failed.length} browser checks failed`);
  process.exit(1);
}
console.log(`\n${results.length} browser checks passed`);
