/**
 * settings.js — the visitor's saved settings: their city (for candle-lighting,
 * Havdalah, fast and prayer times), whether to follow the Israel or
 * outside-Israel calendar, and the welcome-box profile (profile.js).
 *
 * Stored only in this browser's localStorage. The city is sent to Hebcal to
 * calculate times; city *search* text goes to Open-Meteo's free geocoder,
 * because Hebcal's own city search doesn't allow calls from other websites.
 * Open-Meteo returns GeoNames ids, the same ids Hebcal uses.
 */

const SETTINGS_KEY = "omad_settings_v1";
const GEOCODE_BASE = "https://geocoding-api.open-meteo.com/v1/search";

function defaultSettings() {
  return { location: null, israelMode: "auto" };
}

function getSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...defaultSettings(), ...JSON.parse(raw) } : defaultSettings();
  } catch (e) {
    return defaultSettings();
  }
}

function saveSettings(settings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* not persisted */ }
}

function deviceTimeZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; }
}

/** Israel calendar? "auto" follows the saved city's country (or, with no city,
 *  the device's time zone); the visitor can override either way. */
function isInIsrael(settings) {
  if (settings.israelMode === "il") return true;
  if (settings.israelMode === "diaspora") return false;
  if (settings.location) return settings.location.cc === "IL";
  return deviceTimeZone() === "Asia/Jerusalem";
}

/** Query-string fragment identifying the location for Hebcal's calendar and zmanim APIs. */
function hebcalLocationQuery(location) {
  if (!location) return "";
  if (location.geonameid) return `&geonameid=${encodeURIComponent(location.geonameid)}`;
  return `&geo=pos&latitude=${location.lat}&longitude=${location.lon}&tzid=${encodeURIComponent(location.tzid)}`;
}

/** Everything a Hebcal calendar call needs: location, Israel flag, candle times. */
function hebcalCalendarQuery(settings) {
  let q = isInIsrael(settings) ? "&i=on" : "&i=off";
  if (settings.location) q += "&c=on" + hebcalLocationQuery(settings.location);
  return q;
}

// --- The Hebcal calendar, for visitors to Israel too ----------------------------
// Hebcal always sends Israel's schedule for a location in Israel, even when
// asked for outside-Israel customs (i=off). A visitor who keeps two days of
// Yom Tov (outside-Israel customs, city in Israel) gets the holidays and Torah
// readings from Hebcal's outside-Israel calendar (no location), and the times
// (candles, Havdalah, fasts) from the city — adjusted for the extra day:
// Israel's Havdalah on the first day becomes candle lighting for the second,
// and Havdalah is added at nightfall at the end of the second day.

const HEBCAL_CALENDAR = "https://www.hebcal.com/hebcal";

/** Outside-Israel customs with a city in Israel: a visitor keeping two days. */
function isVisitorInIsrael(settings) {
  return !!(settings && settings.location && settings.location.cc === "IL" && settings.israelMode === "diaspora");
}

function hcShift(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

async function hcFetch(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Hebcal ${r.status}`);
  return r.json();
}

/** Hebcal calendar items for `params` ("v=1&cfg=json&start=…&end=…&maj=on…")
 *  with the visitor's location and customs. */
async function hebcalCalendarItems(params, settings) {
  const withCity = hcFetch(`${HEBCAL_CALENDAR}?${params}${hebcalCalendarQuery(settings)}`);
  if (!isVisitorInIsrael(settings)) return (await withCity).items || [];
  // One day more from the outside-Israel calendar, to know whether the last day
  // is the first of two days of Yom Tov.
  const end = (/end=(\d{4}-\d{2}-\d{2})/.exec(params) || [])[1];
  const more = end ? params.replace(`end=${end}`, `end=${hcShift(end, 1)}`) : params;
  const [city, abroad] = await Promise.all([withCity, hcFetch(`${HEBCAL_CALENDAR}?${more}&i=off`)]);
  const items = await mergeVisitorCalendar(abroad.items || [], city.items || [], settings.location);
  return end ? items.filter(e => e.date.slice(0, 10) <= end) : items;
}

/** The outside-Israel holidays, with the city's times fixed for the second day. */
async function mergeVisitorCalendar(abroad, city, location) {
  const day = (e) => e.date.slice(0, 10);
  const timed = (e) => e.date.length > 10;
  const shift = hcShift;
  const weekday = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
  const ytDays = new Set(abroad.filter(e => e.yomtov).map(day));
  const ytTitle = (iso) => (abroad.find(e => e.yomtov && day(e) === iso) || {}).title;

  const out = abroad.filter(e => !timed(e));
  city.filter(timed).forEach(e => {
    const d = day(e);
    // Israel's Havdalah on a first day of Yom Tov: candle lighting for the second.
    if (e.category === "havdalah" && ytDays.has(d) && ytDays.has(shift(d, 1))) {
      out.push(Object.assign({}, e, {
        category: "candles",
        title: e.title.replace(/^Havdalah/, "Candle lighting"),
        memo: ytTitle(shift(d, 1)) || e.memo,
        visitorAdjusted: true
      }));
    } else {
      out.push(e);
    }
  });

  // Havdalah at nightfall after a last day of Yom Tov that Israel doesn't keep
  // (not on a Friday: Shabbat follows straight on).
  const missing = [...ytDays].filter(d => !ytDays.has(shift(d, 1)) && weekday(d) !== 5 &&
    !out.some(e => e.category === "havdalah" && day(e) === d));
  for (const d of missing) {
    try {
      const z = await hcFetch(`https://www.hebcal.com/zmanim?cfg=json&date=${d}${hebcalLocationQuery(location)}`);
      const t = z.times && (z.times.tzeit85deg || z.times.dusk);
      if (t) out.push({ title: `Havdalah: ${t.slice(11, 16)}`, date: t, category: "havdalah", hebrew: "הבדלה", memo: ytTitle(d), visitorAdjusted: true });
    } catch (err) { /* offline: no Havdalah time for that day */ }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

// --- "Where is your home?" -----------------------------------------------------
// One or two days of Yom Tov follow where you live, not where you are this week.
// When the city and the chosen customs disagree (a city in Israel with
// outside-Israel customs, or the other way round), ask once where home is.
// "Automatic" never asks.

/** "visitor" (city in Israel, outside-Israel customs), "israeli-abroad", or null. */
function customsConflict(settings) {
  const loc = settings && settings.location;
  if (!loc || !loc.cc) return null;
  if (loc.cc === "IL" && settings.israelMode === "diaspora") return "visitor";
  if (loc.cc !== "IL" && settings.israelMode === "il") return "israeli-abroad";
  return null;
}

function homeAnswerKey(settings) {
  return `${settings.location.geonameid || settings.location.name}|${settings.israelMode}`;
}

/** The conflict, if it hasn't been answered for this city and choice yet. */
function homeQuestionNeeded(settings) {
  const c = customsConflict(settings);
  return c && settings.homeAnswered !== homeAnswerKey(settings) ? c : null;
}

/** Asks where home is; `onDone(changed)` after an answer (or "Decide later"). */
function askWhereHome(settings, onDone) {
  const kind = customsConflict(settings);
  if (!kind || document.getElementById("home-ask")) return;
  const city = settings.location.name || "your city";
  const visitor = kind === "visitor";
  const overlay = sEl("div", "onboarding-overlay home-ask-overlay");
  overlay.id = "home-ask";
  const modal = sEl("div", "onboarding-modal home-ask");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "home-ask-title");
  overlay.appendChild(modal);
  const title = sEl("h3", "onboarding-title", "Where is your home?");
  title.id = "home-ask-title";
  modal.appendChild(title);
  modal.appendChild(sEl("p", "home-ask-lead", visitor
    ? `You're in ${city}, but chose outside-Israel customs.`
    : `You're in ${city}, but chose Israel customs.`));
  modal.appendChild(sEl("p", "home-ask-why", "How many days of Yom Tov you keep follows where you live — not where you are this week."));

  const close = (changed) => {
    overlay.remove();
    if (onDone) onDone(changed);
  };
  const answer = (keep, home) => {
    if (!keep) settings.israelMode = "auto";
    settings.home = home;
    settings.homeAnswered = keep ? homeAnswerKey(settings) : null;
    saveSettings(settings);
    close(!keep); // changed customs: the page refreshes
  };
  const choice = (label, sub, fn) => {
    const b = sEl("button", "home-ask-choice");
    b.type = "button";
    b.appendChild(sEl("strong", null, label));
    b.appendChild(sEl("span", null, sub));
    b.addEventListener("click", fn);
    return b;
  };
  const list = sEl("div", "home-ask-choices");
  if (visitor) {
    list.appendChild(choice("I live abroad and I'm visiting Israel", "Keep two days of Yom Tov, as at home — what most visitors do.", () => answer(true, "abroad")));
    list.appendChild(choice("I live in Israel", "Use Israel customs: one day of Yom Tov.", () => answer(false, "israel")));
  } else {
    list.appendChild(choice("I live in Israel and I'm visiting", "Keep one day of Yom Tov, as in Israel.", () => answer(true, "israel")));
    list.appendChild(choice("I live outside Israel", `Use the customs here: two days of Yom Tov.`, () => answer(false, "abroad")));
  }
  modal.appendChild(list);
  modal.appendChild(sEl("p", "home-ask-note", visitor
    ? "Some visitors — for example those planning to move to Israel, or long-term students — keep one day. Ask your rabbi."
    : "On the second day, out of respect for the local community, avoid doing work in public. Ask your rabbi."));
  const later = sEl("button", "settings-link-btn home-ask-later", "Decide later");
  later.type = "button";
  later.addEventListener("click", () => close(false));
  modal.appendChild(later);
  overlay.addEventListener("keydown", (e) => { if (e.key === "Escape") close(false); });
  document.body.appendChild(overlay);
  const first = list.querySelector("button");
  if (first) first.focus();
}

// --- Language -------------------------------------------------------------------

/** Offered once a second language is released (or while previewing one). */
function languageChoiceShown() {
  return typeof I18N_RELEASED !== "undefined" && (I18N_RELEASED.length > 1 || LANG !== "en");
}

/** English / Español / עברית pills. Choosing saves it and reloads the page in that language. */
function languageChoice(settings) {
  const offered = Object.keys(I18N_LANGS).filter(l => I18N_RELEASED.includes(l) || l === LANG || LANG !== "en");
  const options = offered.map(id => ({ id, label: I18N_LANGS[id] }));
  const box = choicePills("Language / Idioma / שפה", options, LANG, id => {
    if (id === LANG) return;
    settings.lang = id;
    saveSettings(settings);
    try { sessionStorage.removeItem("omad_lang_preview"); } catch (e) { /* ignore */ }
    // Reload without "?lang=" so the saved choice applies.
    const u = new URL(location.href);
    u.searchParams.delete("lang");
    location.replace(u.toString());
  });
  box.setAttribute("data-i18n-skip", ""); // the language names stay in their own language
  return box;
}

async function searchCities(query) {
  const url = `${GEOCODE_BASE}?name=${encodeURIComponent(query)}&count=8&language=${typeof LANG !== "undefined" ? LANG : "en"}&format=json`; // city names in the reader's language
  const res = await fetch(url);
  if (!res.ok) throw new Error("city search failed");
  const data = await res.json();
  return (data.results || []).map(r => ({
    geonameid: r.id,
    name: r.name,
    region: [r.admin1, r.country].filter(Boolean).join(", "),
    cc: r.country_code,
    lat: Math.round(r.latitude * 10000) / 10000,
    lon: Math.round(r.longitude * 10000) / 10000,
    tzid: r.timezone
  }));
}

/** Hebcal knows most, but not every, GeoNames place. Check once when the city is
 *  chosen and fall back to plain coordinates if Hebcal doesn't recognise the id. */
async function verifyLocationWithHebcal(loc) {
  try {
    const res = await fetch(`https://www.hebcal.com/zmanim?cfg=json&geonameid=${loc.geonameid}`);
    if (res.ok) return loc;
  } catch (e) { /* fall through */ }
  const { geonameid, ...pos } = loc;
  return pos;
}

function getBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) return reject(new Error("Location isn't available in this browser."));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = deviceTimeZone();
        resolve({
          name: "Your current location",
          region: tz,
          // Rounded to ~1 km: plenty for prayer times, and no more precise than needed.
          lat: Math.round(pos.coords.latitude * 100) / 100,
          lon: Math.round(pos.coords.longitude * 100) / 100,
          tzid: tz,
          cc: tz === "Asia/Jerusalem" ? "IL" : null
        });
      },
      () => reject(new Error("We couldn't get your location. You can search for your city instead.")),
      { timeout: 10000, maximumAge: 60 * 60 * 1000 }
    );
  });
}

/** The place's name for use inside a sentence ("Times for your current location"). */
function placeInSentence(loc) {
  if (!loc) return "your city";
  return loc.name === "Your current location" ? "your current location" : loc.name;
}

function locationLabel(loc) {
  if (!loc) return null;
  return loc.name;
}

function settingsSummary(settings, profile) {
  const parts = [];
  if (settings.location) parts.push(locationLabel(settings.location));
  if (profile && profile.reason) parts.push(reasonShort(profile.reason));
  if (profile && profile.nusach && profile.nusach !== "unsure" && profile.nusach !== "other") parts.push(nusachLabel(profile.nusach).split(" (")[0].split(" /")[0]);
  return parts.length ? parts.join(" · ") : "Settings";
}

/** The three customs choices, with "Automatic" saying what it resolves to. */
function israelModeOptions(settings) {
  const autoIL = isInIsrael({ ...settings, israelMode: "auto" });
  return [
    { id: "auto", label: `Automatic (${autoIL ? "Israel" : "outside Israel"})` },
    { id: "il", label: "Israel customs" },
    { id: "diaspora", label: "Outside Israel customs" }
  ];
}

// ---------------------------------------------------------------------
// Settings panel
// ---------------------------------------------------------------------

function sEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Opens the settings panel. `onDone(changed)` runs once it closes;
 *  `changed` is true when anything that affects the page was changed. */
function openSettingsPanel(onDone) {
  const existing = document.getElementById("settings-overlay");
  if (existing) existing.remove();

  const settings = getSettings();
  const profile = { ...emptyProfile(), ...(getProfile() || {}) };
  let changed = false;
  const opener = document.activeElement;

  const overlay = sEl("div", "onboarding-overlay");
  overlay.id = "settings-overlay";
  const modal = sEl("div", "onboarding-modal settings-modal");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "settings-title");
  overlay.appendChild(modal);

  const head = sEl("div", "settings-head");
  const title = sEl("h3", "onboarding-title", "Settings");
  title.id = "settings-title";
  head.appendChild(title);
  const closeX = sEl("button", "settings-close", "×");
  closeX.type = "button";
  closeX.setAttribute("aria-label", "Close settings");
  head.appendChild(closeX);
  modal.appendChild(head);
  modal.appendChild(sEl("p", "settings-privacy", "🔒 Saved only on this device. Only your city is sent (to Hebcal), to calculate times."));

  // Language / Idioma / שפה — each language named in itself. The page reloads in it.
  if (typeof languageChoice === "function" && languageChoiceShown()) {
    const langSec = sEl("section", "settings-section settings-lang");
    langSec.appendChild(sEl("h4", "settings-subtitle", "Language / Idioma / שפה"));
    langSec.appendChild(languageChoice(settings));
    modal.appendChild(langSec);
  }

  function numbered(n, title, hint) {
    const sec = sEl("section", "settings-section settings-section--num");
    const h = sEl("h4", "settings-label");
    h.appendChild(sEl("span", "settings-num", String(n)));
    h.appendChild(document.createTextNode(title));
    sec.appendChild(h);
    if (hint) sec.appendChild(sEl("p", "settings-help", hint));
    return sec;
  }
  function saveP() { Object.assign(profile, saveProfile(profile)); changed = true; }

  // --- 1. What brings you here ------------------------------------------
  const reasonSec = numbered(1, "What brings you here?", "Sets how much we explain and the kind of encouragement you'll see.");
  reasonSec.appendChild(choicePills("What brings you here", REASONS, profile.reason, id => { profile.reason = id; saveP(); }, true));
  modal.appendChild(reasonSec);

  // --- 2. About you -----------------------------------------------------
  const aboutSec = numbered(2, "About you", "Some mitzvot are different for men and women. We'll show the ones that are yours.");
  aboutSec.appendChild(aboutYouFields(profile, saveP));
  modal.appendChild(aboutSec);

  // --- 3. Nusach --------------------------------------------------------
  const nusachSec = numbered(3, "Your prayer tradition (nusach)", "Blessings and customs follow your tradition. Not sure? We'll show the common practice and the alternatives.");
  nusachSec.appendChild(choicePills("Prayer tradition", NUSACHS, profile.nusach, id => { profile.nusach = id; saveP(); }));
  nusachSec.appendChild(sEl("p", "pill-note", "Your tradition also adds the days your community keeps to the calendar."));
  nusachSec.appendChild(nusachHelp());
  modal.appendChild(nusachSec);

  // --- 4. Where you are -------------------------------------------------
  const locSection = numbered(4, "Where you are", "Your city sets candle-lighting, Havdalah, fast and prayer times.");

  const current = sEl("div", "settings-current");
  locSection.appendChild(current);

  const searchRow = sEl("div", "settings-search");
  const input = sEl("input", "settings-input");
  input.type = "search";
  input.placeholder = "Search for a city…";
  input.setAttribute("aria-label", "Search for a city");
  input.autocomplete = "off";
  searchRow.appendChild(input);
  locSection.appendChild(searchRow);

  const results = sEl("ul", "settings-results");
  results.setAttribute("role", "listbox");
  results.setAttribute("aria-label", "Matching cities");
  locSection.appendChild(results);

  const geoBtn = sEl("button", "settings-link-btn", "Use my current location instead");
  geoBtn.type = "button";
  locSection.appendChild(geoBtn);

  const locStatus = sEl("p", "settings-status");
  locStatus.setAttribute("role", "status");
  locSection.appendChild(locStatus);
  modal.appendChild(locSection);

  function renderCurrent() {
    current.innerHTML = "";
    if (settings.location) {
      const label = sEl("span", "settings-current-name", settings.location.name);
      current.appendChild(label);
      if (settings.location.region) current.appendChild(sEl("span", "settings-current-region", " · " + settings.location.region));
      const clear = sEl("button", "settings-link-btn", "Remove");
      clear.type = "button";
      clear.addEventListener("click", () => {
        settings.location = null;
        saveSettings(settings);
        changed = true;
        renderCurrent();
        renderIsrael();
      });
      current.appendChild(clear);
    } else {
      current.appendChild(sEl("span", "settings-current-none", "No city set — times are hidden or approximate."));
    }
  }

  async function chooseLocation(loc) {
    locStatus.textContent = "Saving…";
    const verified = loc.geonameid ? await verifyLocationWithHebcal(loc) : loc;
    settings.location = verified;
    saveSettings(settings);
    changed = true;
    input.value = "";
    results.innerHTML = "";
    locStatus.textContent = `Saved: ${verified.name}.`;
    renderCurrent();
    renderIsrael();
    checkHome();
  }

  let searchTimer = null;
  let searchSeq = 0;
  input.addEventListener("input", () => {
    clearTimeout(searchTimer);
    const q = input.value.trim();
    if (q.length < 2) { results.innerHTML = ""; locStatus.textContent = ""; return; }
    searchTimer = setTimeout(async () => {
      const seq = ++searchSeq;
      locStatus.textContent = "Searching…";
      try {
        const found = await searchCities(q);
        if (seq !== searchSeq) return;
        results.innerHTML = "";
        locStatus.textContent = found.length ? "" : "No cities found — try another spelling.";
        found.forEach(c => {
          const li = sEl("li");
          const btn = sEl("button", "settings-result");
          btn.type = "button";
          btn.setAttribute("role", "option");
          btn.appendChild(sEl("span", "settings-result-name", c.name));
          btn.appendChild(sEl("span", "settings-result-region", c.region));
          btn.addEventListener("click", () => chooseLocation(c));
          li.appendChild(btn);
          results.appendChild(li);
        });
      } catch (e) {
        if (seq === searchSeq) locStatus.textContent = "City search isn't available right now — please try again.";
      }
    }, 300);
  });

  geoBtn.addEventListener("click", async () => {
    locStatus.textContent = "Asking your browser for your location…";
    try {
      await chooseLocation(await getBrowserLocation());
    } catch (e) {
      locStatus.textContent = e.message;
    }
  });

  // --- Israel / outside Israel -----------------------------------------
  // Israel / outside Israel customs, inside "Where you are".
  locSection.appendChild(sEl("div", "pill-sub", "Customs"));
  const ilWrap = sEl("div");
  locSection.appendChild(ilWrap);
  locSection.appendChild(sEl("p", "pill-note", "Outside Israel, most festivals have an extra day and some weeks' Torah readings differ. Visiting Israel? Keep the customs of where you live."));

  function renderIsrael() {
    ilWrap.innerHTML = "";
    ilWrap.appendChild(choicePills("Israel or outside Israel customs", israelModeOptions(settings), settings.israelMode || "auto", id => {
      settings.israelMode = id;
      saveSettings(settings);
      changed = true;
      checkHome();
    }));
  }

  // City and customs disagree: ask where home is (once per city and choice).
  function checkHome() {
    if (!homeQuestionNeeded(settings)) return;
    askWhereHome(settings, () => { changed = true; renderIsrael(); });
  }

  // --- Show me everything -----------------------------------------------
  const allSec = sEl("section", "settings-section");
  const allLabel = sEl("label", "settings-toggle");
  const allBox = sEl("input");
  allBox.type = "checkbox";
  allBox.className = "settings-switch";
  allBox.checked = !!profile.showAll;
  allBox.addEventListener("change", () => { profile.showAll = allBox.checked; saveP(); });
  allLabel.appendChild(allBox);
  const allText = sEl("span", "settings-toggle-text", "Show me everything");
  allText.appendChild(sEl("small", null, "See practices for everyone, each one labeled (for men, for women, with children…)."));
  allLabel.appendChild(allText);
  allSec.appendChild(allLabel);

  // Explain Jewish words (glossary.js): on by default, except for "Just reminders".
  if (typeof glEnabled === "function" && (typeof i18nHas !== "function" || i18nHas("glossary"))) {
    const glLabel = sEl("label", "settings-toggle");
    const glBox = sEl("input");
    glBox.type = "checkbox";
    glBox.className = "settings-switch";
    glBox.checked = glEnabled();
    glBox.addEventListener("change", () => {
      settings.glossary = glBox.checked;
      saveSettings(settings);
      changed = true;
    });
    glLabel.appendChild(glBox);
    const glText = sEl("span", "settings-toggle-text", "Explain Jewish words");
    glText.appendChild(sEl("small", null, "Underline words like Tachanun or Kiddush so you can tap (or hover) for a short explanation. The full Glossary is always in the menu."));
    glLabel.appendChild(glText);
    allSec.appendChild(glLabel);
  }
  modal.appendChild(allSec);

  // --- 5. Reminders -------------------------------------------------------
  const rSection = numbered(5, "Reminders", "These only work while this page (or the installed app) is open.");
  const rStatus = sEl("p", "settings-status");
  rStatus.setAttribute("role", "status");
  settings.reminders = settings.reminders || { candles: false, prep: false };

  function reminderToggle(key, text) {
    const label = sEl("label", "settings-radio");
    const box = sEl("input");
    box.type = "checkbox";
    box.checked = !!settings.reminders[key];
    box.addEventListener("change", async () => {
      settings.reminders[key] = box.checked;
      saveSettings(settings);
      changed = true;
      if (box.checked && "Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch (e) { /* ignore */ }
      }
      renderReminderStatus();
    });
    label.appendChild(box);
    label.appendChild(sEl("span", null, text));
    return label;
  }

  function renderReminderStatus() {
    const anyOn = settings.reminders.candles || settings.reminders.prep || settings.reminders.tefillin;
    if (!anyOn) { rStatus.textContent = ""; return; }
    if ((settings.reminders.candles || settings.reminders.tefillin) && !settings.location) {
      rStatus.textContent = "Set your city above so we know the times for your reminders.";
    } else if (!("Notification" in window)) {
      rStatus.textContent = "This browser doesn't support notifications — reminders will appear on the page instead.";
    } else if (Notification.permission === "granted") {
      rStatus.textContent = "Notifications are on.";
    } else if (Notification.permission === "denied") {
      rStatus.textContent = "Notifications are blocked for this site — reminders will appear on the page instead.";
    } else {
      rStatus.textContent = "Reminders will appear on the page.";
    }
  }

  const rGroup = sEl("div", "settings-radios");
  rGroup.appendChild(reminderToggle("candles", "Candle lighting — 30 minutes before"));
  // Tallit and tefillin — a men's mitzvah, so for women only with "Show me everything".
  if (profile.gender !== "female" || profile.showAll) {
    rGroup.appendChild(reminderToggle("tefillin", "Tallit and tefillin — 30 minutes before the best time for Shacharit ends (weekdays)"));
  }
  rGroup.appendChild(reminderToggle("prep", "When a holiday prep checklist is ready"));
  rSection.appendChild(rGroup);
  rSection.appendChild(rStatus);

  // Weekly & holiday messages (OneSignal push) — only offered once configured.
  if (pushConfigured()) {
    const pushLabel = sEl("label", "settings-radio settings-push");
    const pushBox = sEl("input");
    pushBox.type = "checkbox";
    pushBox.checked = pushOptedIn();
    const pushStatus = sEl("p", "settings-status");
    pushStatus.setAttribute("role", "status");
    pushBox.addEventListener("change", async () => {
      pushStatus.textContent = "One moment…";
      pushStatus.textContent = await setPushOptIn(pushBox.checked);
    });
    pushLabel.appendChild(pushBox);
    pushLabel.appendChild(sEl("span", null, "Weekly & holiday messages — even when the app is closed"));
    rSection.appendChild(pushLabel);
    rSection.appendChild(sEl("p", "settings-help", "Sent through OneSignal, an outside service, which stores a subscription ID for this device — no name or email. On iPhone, add the app to your home screen first."));
    rSection.appendChild(pushStatus);
  }

  modal.appendChild(rSection);
  renderReminderStatus();

  // --- Done (and About, which isn't in the phone's bottom bar) -----------
  const foot = sEl("div", "settings-foot");
  const about = sEl("a", "settings-link-btn", "About One Mitzva a Day");
  about.href = "about.html";
  foot.appendChild(about);
  const done = sEl("button", "settings-done", "Done");
  done.type = "button";
  foot.appendChild(done);
  modal.appendChild(foot);

  function close() {
    overlay.remove();
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKey);
    if (opener && opener.focus) opener.focus();
    onDone(changed);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  done.addEventListener("click", close);
  closeX.addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", onKey);

  renderCurrent();
  renderIsrael();
  document.body.appendChild(overlay);
  document.body.classList.add("no-scroll");
  closeX.focus();
}
