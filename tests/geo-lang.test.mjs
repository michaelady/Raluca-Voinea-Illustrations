import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isSearchBot,
  languageFromGeo,
  lookupGeo,
  normalizeGeoPayload,
  resolveRedirect,
  resolveSwissCanton,
  saveLanguagePreference,
  LANG_PREF_KEY,
} from "../src/geo-lang.js";

describe("geo to language mapping", () => {
  it("maps Romania and Moldova to Romanian", () => {
    assert.equal(languageFromGeo({ country: "RO" }), "ro");
    assert.equal(languageFromGeo({ country: "MD" }), "ro");
  });

  it("maps Germany, Austria, and Liechtenstein to German", () => {
    assert.equal(languageFromGeo({ country: "DE" }), "de");
    assert.equal(languageFromGeo({ country: "AT" }), "de");
    assert.equal(languageFromGeo({ country: "LI" }), "de");
  });

  it("maps France, Monaco, and Luxembourg to French", () => {
    assert.equal(languageFromGeo({ country: "FR" }), "fr");
    assert.equal(languageFromGeo({ country: "MC" }), "fr");
    assert.equal(languageFromGeo({ country: "LU" }), "fr");
  });

  it("maps Italy and San Marino to Italian", () => {
    assert.equal(languageFromGeo({ country: "IT" }), "it");
    assert.equal(languageFromGeo({ country: "SM" }), "it");
  });

  it("maps the UK, US, and unknown countries to English", () => {
    assert.equal(languageFromGeo({ country: "GB" }), "en");
    assert.equal(languageFromGeo({ country: "US" }), "en");
    assert.equal(languageFromGeo({ country: "JP" }), "en");
    assert.equal(languageFromGeo({ country: "BR" }), "en");
  });

  it("maps Romandy cantons and cities to French", () => {
    assert.equal(languageFromGeo({ country: "CH", regionCode: "VD" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", region: "Canton de Vaud" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", region: "Waadt" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "NE" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", region: "Neuchâtel" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", city: "Lausanne" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", city: "Geneva" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", city: "Genève" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "GE" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "JU" }), "fr");
    assert.equal(languageFromGeo({ country: "CH", region: "Jura" }), "fr");
  });

  it("maps German-speaking Swiss cantons and cities to German", () => {
    assert.equal(languageFromGeo({ country: "CH", regionCode: "ZH" }), "de");
    assert.equal(languageFromGeo({ country: "CH", region: "Kanton Zurich" }), "de");
    assert.equal(languageFromGeo({ country: "CH", region: "Zürich" }), "de");
    assert.equal(languageFromGeo({ country: "CH", city: "Zurich" }), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "BE" }), "de");
    assert.equal(languageFromGeo({ country: "CH", region: "Canton de Berne" }), "de");
    assert.equal(languageFromGeo({ country: "CH", city: "Bern" }), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "BS" }), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "AG" }), "de");
    assert.equal(languageFromGeo({ country: "CH", city: "Lucerne" }), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "GR" }), "de");
  });

  it("maps Ticino to Italian", () => {
    assert.equal(languageFromGeo({ country: "CH", regionCode: "TI" }), "it");
    assert.equal(languageFromGeo({ country: "CH", region: "Ticino" }), "it");
    assert.equal(languageFromGeo({ country: "CH", region: "Tessin" }), "it");
    assert.equal(languageFromGeo({ country: "CH", city: "Lugano" }), "it");
  });

  it("respects browser language in bilingual Swiss cantons", () => {
    assert.equal(languageFromGeo({ country: "CH", regionCode: "FR" }, ["de-CH", "en"]), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "FR" }, ["fr-CH"]), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "VS" }, ["de"]), "de");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "VS" }, ["en-US"]), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "BE" }, ["fr-CH"]), "fr");
    assert.equal(languageFromGeo({ country: "CH", regionCode: "BE" }, ["de-CH"]), "de");
  });

  it("defaults Switzerland without a region using browser language, otherwise German", () => {
    assert.equal(languageFromGeo({ country: "CH" }, ["fr-CH"]), "fr");
    assert.equal(languageFromGeo({ country: "CH" }, ["it-CH"]), "it");
    assert.equal(languageFromGeo({ country: "CH" }, ["en-US"]), "de");
    assert.equal(languageFromGeo({ country: "CH" }), "de");
  });

  it("falls back to navigator languages when geo is missing", () => {
    assert.equal(languageFromGeo(null, ["ro-RO", "en"]), "ro");
    assert.equal(languageFromGeo(null, ["de-DE"]), "de");
    assert.equal(languageFromGeo(null, ["en-GB"]), "en");
    assert.equal(languageFromGeo(null, ["ja-JP"]), "en");
  });

  it("resolves canton codes from names used by geo APIs", () => {
    assert.equal(resolveSwissCanton({ region: "Kanton Zurich", regionCode: "ZH" }), "ZH");
    assert.equal(resolveSwissCanton({ region: "Canton de Vaud" }), "VD");
    assert.equal(resolveSwissCanton({ region: "Canton de Geneve" }), "GE");
    assert.equal(resolveSwissCanton({ city: "Neuchâtel" }), "NE");
  });
});

describe("redirect decisions", () => {
  it("redirects a first visit on / from Romania to /ro/", () => {
    assert.equal(
      resolveRedirect({ pathname: "/", geo: { country: "RO" }, userAgent: "Mozilla/5.0" }),
      "/ro/"
    );
  });

  it("preserves query and hash on redirect", () => {
    assert.equal(
      resolveRedirect({
        pathname: "/",
        search: "?utm=1",
        hash: "#contact",
        geo: { country: "DE" },
        userAgent: "Mozilla/5.0",
      }),
      "/de/?utm=1#contact"
    );
  });

  it("does not redirect explicit language URLs", () => {
    assert.equal(
      resolveRedirect({ pathname: "/fr/", geo: { country: "RO" }, userAgent: "Mozilla/5.0" }),
      null
    );
    assert.equal(
      resolveRedirect({ pathname: "/de/gallery.html", geo: { country: "US" }, userAgent: "Mozilla/5.0" }),
      null
    );
  });

  it("does not geo-redirect the English gallery on a first visit", () => {
    assert.equal(
      resolveRedirect({ pathname: "/gallery.html", geo: { country: "RO" }, userAgent: "Mozilla/5.0" }),
      null
    );
  });

  it("lets a manual preference override geography", () => {
    assert.equal(
      resolveRedirect({
        pathname: "/",
        storedPref: "en",
        geo: { country: "RO" },
        userAgent: "Mozilla/5.0",
      }),
      null
    );
    assert.equal(
      resolveRedirect({
        pathname: "/",
        storedPref: "it",
        geo: { country: "RO" },
        userAgent: "Mozilla/5.0",
      }),
      "/it/"
    );
    assert.equal(
      resolveRedirect({
        pathname: "/gallery.html",
        storedPref: "fr",
        geo: { country: "US" },
        userAgent: "Mozilla/5.0",
      }),
      "/fr/gallery.html"
    );
  });

  it("never redirects search-engine crawlers", () => {
    assert.equal(isSearchBot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"), true);
    assert.equal(isSearchBot("Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"), true);
    assert.equal(
      resolveRedirect({
        pathname: "/",
        geo: { country: "RO" },
        userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1)",
      }),
      null
    );
  });

  it("stays on English for UK and US visitors", () => {
    assert.equal(resolveRedirect({ pathname: "/", geo: { country: "GB" }, userAgent: "Mozilla/5.0" }), null);
    assert.equal(resolveRedirect({ pathname: "/", geo: { country: "US" }, userAgent: "Mozilla/5.0" }), null);
  });
});

describe("geo lookup cache and payloads", () => {
  it("normalizes ipwho.is and geojs payloads", () => {
    assert.deepEqual(
      normalizeGeoPayload({
        success: true,
        country_code: "CH",
        region: "Canton de Vaud",
        region_code: "VD",
        city: "Lausanne",
      }),
      { country: "CH", region: "Canton de Vaud", regionCode: "VD", city: "Lausanne" }
    );
    assert.deepEqual(
      normalizeGeoPayload({ country_code: "RO", region: "Ilfov", city: "Voluntari" }),
      { country: "RO", region: "Ilfov", regionCode: "", city: "Voluntari" }
    );
  });

  it("caches the geo lookup for the session", async () => {
    const store = new Map();
    const cacheStorage = {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, value),
    };
    let calls = 0;
    const fetchImpl = async () => {
      calls += 1;
      return {
        ok: true,
        json: async () => ({ success: true, country_code: "RO", region: "Cluj", city: "Cluj-Napoca" }),
      };
    };

    const first = await lookupGeo({ fetchImpl, cacheStorage, endpoints: ["https://example.test/geo"] });
    const second = await lookupGeo({ fetchImpl, cacheStorage, endpoints: ["https://example.test/geo"] });
    assert.equal(first.country, "RO");
    assert.equal(second.country, "RO");
    assert.equal(calls, 1);
  });

  it("saves a manual language preference", () => {
    const store = new Map();
    const storage = {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, value),
    };
    saveLanguagePreference("fr", storage);
    assert.equal(store.get(LANG_PREF_KEY), "fr");
  });
});
