export const LANGUAGES = ["en", "fr", "de", "it", "ro"];
export const LANG_PREF_KEY = "site-lang-pref";
export const GEO_CACHE_KEY = "site-geo";
export const GEO_TIMEOUT_MS = 1500;
export const GEO_ENDPOINTS = [
  "https://get.geojs.io/v1/ip/geo.json",
  "https://ipwho.is/",
];

const BOT_UA =
  /googlebot|bingbot|bingpreview|slurp|duckduckbot|baiduspider|yandex(?:bot|images)|facebookexternalhit|facebot|twitterbot|linkedinbot|applebot|semrushbot|ahrefsbot|dotbot|mj12bot|petalbot|bytespider|gptbot|claudebot|ia_archiver|rogerbot|screaming frog|chrome-lighthouse|storebot-google|google-inspectiontool|apis-google|mediapartners-google|adsbot-google|duckassistbot|whatsapp|telegrambot|discordbot|pinterest|redditbot|embedly|quora link preview|skypeuripreview|vkshare|preview|crawler|spider|\bbot\b/i;

const COUNTRY_LANG = {
  RO: "ro",
  MD: "ro",
  DE: "de",
  AT: "de",
  LI: "de",
  FR: "fr",
  MC: "fr",
  LU: "fr",
  IT: "it",
  SM: "it",
};

const FRENCH_CANTONS = new Set(["GE", "VD", "NE", "JU"]);
const BILINGUAL_FR_DE_CANTONS = new Set(["FR", "VS"]);
const ITALIAN_CANTONS = new Set(["TI"]);
const GERMAN_CANTONS = new Set([
  "ZH",
  "BE",
  "LU",
  "UR",
  "SZ",
  "OW",
  "NW",
  "GL",
  "ZG",
  "SO",
  "BS",
  "BL",
  "SH",
  "AR",
  "AI",
  "SG",
  "GR",
  "AG",
  "TG",
]);

const CANTON_NAMES = {
  GE: ["geneva", "geneve", "genf", "ginevra"],
  VD: ["vaud", "waadt"],
  NE: ["neuchatel", "neuenburg"],
  JU: ["jura"],
  FR: ["fribourg", "freiburg"],
  VS: ["valais", "wallis", "vallese"],
  TI: ["ticino", "tessin"],
  ZH: ["zurich", "zuerich"],
  BE: ["bern", "berne", "berna"],
  LU: ["lucerne", "luzern"],
  UR: ["uri"],
  SZ: ["schwyz"],
  OW: ["obwalden", "obwald"],
  NW: ["nidwalden", "nidwald"],
  GL: ["glarus", "glaris"],
  ZG: ["zug", "zoug"],
  SO: ["solothurn", "soleure", "soletta"],
  BS: ["basel stadt", "basel-stadt", "basle city", "bale ville", "basilea citta", "basel"],
  BL: ["basel landschaft", "basel-landschaft", "basel land", "basle country", "bale campagne", "basilea campagna"],
  SH: ["schaffhausen", "schaffhouse", "sciaffusa"],
  AR: ["appenzell ausserrhoden", "appenzell rhodes exterieures", "ausserrhoden"],
  AI: ["appenzell innerrhoden", "appenzell rhodes interieures", "innerrhoden"],
  SG: ["st gallen", "saint gallen", "sankt gallen", "st gall", "san gallo"],
  GR: ["graubunden", "grisons", "grigioni"],
  AG: ["aargau", "argovie", "argovia"],
  TG: ["thurgau", "thurgovie", "turgovia"],
};

const CITY_CANTONS = {
  geneva: "GE",
  geneve: "GE",
  genf: "GE",
  carouge: "GE",
  meyrin: "GE",
  vernier: "GE",
  lancy: "GE",
  onex: "GE",
  thonex: "GE",
  "versoix": "GE",
  lausanne: "VD",
  montreux: "VD",
  nyon: "VD",
  vevey: "VD",
  morges: "VD",
  yverdon: "VD",
  "yverdon les bains": "VD",
  renens: "VD",
  pully: "VD",
  gland: "VD",
  aigle: "VD",
  neuchatel: "NE",
  neuenburg: "NE",
  "la chaux de fonds": "NE",
  "le locle": "NE",
  delemont: "JU",
  delsberg: "JU",
  porrentruy: "JU",
  fribourg: "FR",
  freiburg: "FR",
  bulle: "FR",
  villars: "FR",
  sion: "VS",
  sitten: "VS",
  sierre: "VS",
  siders: "VS",
  martigny: "VS",
  monthey: "VS",
  brig: "VS",
  visp: "VS",
  lugano: "TI",
  locarno: "TI",
  bellinzona: "TI",
  mendrisio: "TI",
  chiasso: "TI",
  ascona: "TI",
  zurich: "ZH",
  zuerich: "ZH",
  winterthur: "ZH",
  uster: "ZH",
  dubendorf: "ZH",
  dietikon: "ZH",
  wetzikon: "ZH",
  bern: "BE",
  berne: "BE",
  biel: "BE",
  bienne: "BE",
  thun: "BE",
  thoune: "BE",
  burgdorf: "BE",
  interlaken: "BE",
  basel: "BS",
  basle: "BS",
  "riehen": "BS",
  liestal: "BL",
  allschwil: "BL",
  pratteln: "BL",
  aarau: "AG",
  baden: "AG",
  wettingen: "AG",
  lucerne: "LU",
  luzern: "LU",
  "st gallen": "SG",
  "saint gallen": "SG",
  "sankt gallen": "SG",
  zug: "ZG",
  frauenfeld: "TG",
  kreuzlingen: "TG",
  solothurn: "SO",
  olten: "SO",
  schwyz: "SZ",
  chur: "GR",
  davos: "GR",
  "st moritz": "GR",
  "saint moritz": "GR",
};

export function isSearchBot(userAgent = "") {
  return BOT_UA.test(String(userAgent || ""));
}

export function readStoredPreference(storage) {
  try {
    const value = storage?.getItem?.(LANG_PREF_KEY)?.toLowerCase();
    return LANGUAGES.includes(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveLanguagePreference(lang, storage) {
  if (!LANGUAGES.includes(lang)) return;
  try {
    storage?.setItem?.(LANG_PREF_KEY, lang);
  } catch {
    /* ignore quota / private mode */
  }
}

export function isDefaultRootPath(pathname = "/") {
  const clean = String(pathname || "/").replace(/\/index\.html$/i, "/") || "/";
  return clean === "/";
}

export function isEnglishGalleryPath(pathname = "/") {
  const clean = String(pathname || "/").replace(/\/+$/, "") || "/";
  return clean === "/gallery.html";
}

export function isExplicitLanguagePath(pathname = "/") {
  const first = String(pathname || "/")
    .split("/")
    .filter(Boolean)[0];
  return Boolean(first && LANGUAGES.includes(first) && first !== "en");
}

export function languageFromNavigator(languages = []) {
  for (const entry of languages) {
    const code = String(entry || "")
      .toLowerCase()
      .split("-")[0];
    if (LANGUAGES.includes(code)) return code;
  }
  return null;
}

function firstSwissBrowserLang(languages = []) {
  for (const entry of languages) {
    const code = String(entry || "")
      .toLowerCase()
      .split("-")[0];
    if (code === "fr" || code === "de" || code === "it") return code;
  }
  return null;
}

function normalizePlace(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(
      /\b(canton|kanton|cantone|de|du|des|of|the|republic|and|stadt|city)\b/g,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
}

function cantonFromCode(value) {
  const raw = String(value || "")
    .toUpperCase()
    .replace(/^CH[-_]?/, "")
    .trim();
  if (/^[A-Z]{2}$/.test(raw) && CANTON_NAMES[raw]) return raw;
  return null;
}

function cantonFromName(value) {
  const normalized = normalizePlace(value);
  if (!normalized) return null;
  const asCode = cantonFromCode(normalized);
  if (asCode) return asCode;

  let best = null;
  let bestLen = 0;
  for (const [code, names] of Object.entries(CANTON_NAMES)) {
    for (const name of names) {
      if (normalized === name || normalized.endsWith(` ${name}`) || normalized.startsWith(`${name} `)) {
        if (name.length > bestLen) {
          best = code;
          bestLen = name.length;
        }
      }
    }
  }
  return best;
}

function cantonFromCity(value) {
  const normalized = normalizePlace(value);
  if (!normalized) return null;
  if (CITY_CANTONS[normalized]) return CITY_CANTONS[normalized];
  for (const [city, code] of Object.entries(CITY_CANTONS)) {
    if (normalized === city || normalized.startsWith(`${city} `) || normalized.endsWith(` ${city}`)) {
      return code;
    }
  }
  return null;
}

export function resolveSwissCanton({ region, regionCode, city } = {}) {
  return cantonFromCode(regionCode) || cantonFromName(region) || cantonFromCity(city) || cantonFromName(city);
}

function languageFromCanton(canton, languages = []) {
  const browserSwiss = firstSwissBrowserLang(languages);
  if (!canton) {
    if (browserSwiss) return browserSwiss;
    return "de";
  }
  if (ITALIAN_CANTONS.has(canton)) return "it";
  if (FRENCH_CANTONS.has(canton)) return "fr";
  if (BILINGUAL_FR_DE_CANTONS.has(canton)) {
    if (browserSwiss === "de") return "de";
    return "fr";
  }
  if (canton === "BE") {
    if (browserSwiss === "fr") return "fr";
    return "de";
  }
  if (GERMAN_CANTONS.has(canton)) return "de";
  if (browserSwiss) return browserSwiss;
  return "de";
}

export function languageFromGeo(geo, languages = []) {
  if (!geo || !geo.country) {
    return languageFromNavigator(languages) || "en";
  }
  const country = String(geo.country).toUpperCase();
  if (country === "CH") {
    return languageFromCanton(resolveSwissCanton(geo), languages);
  }
  return COUNTRY_LANG[country] || "en";
}

export function normalizeGeoPayload(data) {
  if (!data || typeof data !== "object") return null;
  if (data.success === false || data.error) return null;
  const country = data.country_code || data.countryCode || data.country;
  if (!country || String(country).length !== 2) return null;
  return {
    country: String(country).toUpperCase(),
    region: data.region || data.regionName || data.region_name || data.stateProv || data.state || "",
    regionCode:
      data.region_code || data.regionCode || data.region_code_iso || data.stateProvCode || data.state_code || "",
    city: data.city || data.cityName || data.city_name || "",
  };
}

function geoHasSwissDetail(geo) {
  return Boolean(geo && (geo.region || geo.regionCode || geo.city));
}

async function fetchJson(url, { fetchImpl, timeoutMs }) {
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timer = setTimeout(() => controller?.abort(), timeoutMs);
  try {
    const response = await fetchImpl(url, {
      method: "GET",
      signal: controller?.signal,
      credentials: "omit",
      headers: { Accept: "application/json" },
    });
    if (!response?.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function readCachedGeo(storage) {
  try {
    const raw = storage?.getItem?.(GEO_CACHE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function writeCachedGeo(storage, value) {
  try {
    storage?.setItem?.(GEO_CACHE_KEY, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export async function lookupGeo({
  fetchImpl = globalThis.fetch,
  cacheStorage = globalThis.sessionStorage,
  timeoutMs = GEO_TIMEOUT_MS,
  endpoints = GEO_ENDPOINTS,
} = {}) {
  const cached = readCachedGeo(cacheStorage);
  if (cached !== undefined) return cached;

  let geo = null;
  for (const url of endpoints) {
    const payload = await fetchJson(url, { fetchImpl, timeoutMs });
    const parsed = normalizeGeoPayload(payload);
    if (!parsed) continue;
    if (!geo) geo = parsed;
    if (parsed.country !== "CH" || geoHasSwissDetail(parsed)) {
      geo = parsed;
      break;
    }
    geo = { ...geo, ...parsed, country: "CH" };
  }

  writeCachedGeo(cacheStorage, geo);
  return geo;
}

function pagePath(lang, isGallery = false) {
  if (isGallery) return lang === "en" ? "/gallery.html" : `/${lang}/gallery.html`;
  return lang === "en" ? "/" : `/${lang}/`;
}

function langFromPath(pathname = "/") {
  const parts = String(pathname || "/")
    .split("/")
    .filter(Boolean);
  if (parts[0] && LANGUAGES.includes(parts[0])) return parts[0];
  return "en";
}

export function destinationForLanguage(lang, pathname, search = "", hash = "") {
  const isGallery = String(pathname || "").includes("gallery.html");
  return `${pagePath(lang, isGallery)}${search || ""}${hash || ""}`;
}

export function resolveRedirect({
  pathname = "/",
  search = "",
  hash = "",
  storedPref = null,
  geo = null,
  languages = [],
  userAgent = "",
  geoLookupFailed = false,
} = {}) {
  if (isSearchBot(userAgent)) return null;
  if (isExplicitLanguagePath(pathname)) return null;

  const current = langFromPath(pathname);
  const onRoot = isDefaultRootPath(pathname);
  const onEnglishGallery = isEnglishGalleryPath(pathname);
  if (!onRoot && !onEnglishGallery) return null;

  if (storedPref && LANGUAGES.includes(storedPref)) {
    if (storedPref === current) return null;
    if (onRoot || onEnglishGallery) return destinationForLanguage(storedPref, pathname, search, hash);
  }

  if (!onRoot) return null;

  const lang = geoLookupFailed || !geo ? languageFromNavigator(languages) || "en" : languageFromGeo(geo, languages);
  if (!lang || lang === current) return null;
  return destinationForLanguage(lang, pathname, search, hash);
}

export function bindLanguagePreferenceClicks(root = globalThis.document, storage = globalThis.localStorage) {
  root?.querySelectorAll?.("a[data-lang]")?.forEach((el) => {
    el.addEventListener("click", () => {
      const lang = el.getAttribute("data-lang");
      saveLanguagePreference(lang, storage);
    });
  });
}

export function revealPage(doc = globalThis.document) {
  doc?.documentElement?.classList?.remove("geo-pending");
}

export async function maybeRedirectByLocale({
  location = globalThis.location,
  navigator: nav = globalThis.navigator,
  localStorage: prefStorage = globalThis.localStorage,
  sessionStorage: cacheStorage = globalThis.sessionStorage,
  fetchImpl = globalThis.fetch,
  document: doc = globalThis.document,
} = {}) {
  const pathname = location?.pathname || "/";
  const search = location?.search || "";
  const hash = location?.hash || "";
  const userAgent = nav?.userAgent || "";
  const languages = nav?.languages?.length ? [...nav.languages] : nav?.language ? [nav.language] : [];
  const storedPref = readStoredPreference(prefStorage);

  const early = resolveRedirect({
    pathname,
    search,
    hash,
    storedPref,
    userAgent,
    languages,
    geo: null,
    geoLookupFailed: true,
  });

  if (isSearchBot(userAgent) || isExplicitLanguagePath(pathname) || storedPref) {
    if (early && early !== `${pathname}${search}${hash}`) {
      location.replace(early);
      return early;
    }
    revealPage(doc);
    return null;
  }

  if (!isDefaultRootPath(pathname)) {
    revealPage(doc);
    return null;
  }

  let geo = null;
  let geoLookupFailed = false;
  try {
    geo = await lookupGeo({ fetchImpl, cacheStorage });
    if (!geo) geoLookupFailed = true;
  } catch {
    geoLookupFailed = true;
  }

  const dest = resolveRedirect({
    pathname,
    search,
    hash,
    storedPref,
    geo,
    languages,
    userAgent,
    geoLookupFailed,
  });

  if (dest && dest !== `${pathname}${search}${hash}`) {
    location.replace(dest);
    return dest;
  }

  revealPage(doc);
  return null;
}
