/**
 * i18n.js — the app's languages. English is the source; Spanish and Hebrew
 * (right to left) are the translations. Loaded first on every page.
 *
 *  • LANG: "?lang=es" in the address (for checking — kept for this tab) → the
 *    language chosen in Settings (settings.lang) → the phone's language, if that
 *    language is released → "en".
 *  • t("Until {time}", { time }) → the text in LANG, with its {placeholders} filled.
 *  • Text on the page is translated as it appears, by exact match: the page's
 *    own markup on load, and anything drawn later (a MutationObserver). So most
 *    code needs no change; text built from parts uses t().
 *  • No mixing: a Spanish reader sees only Spanish (and Hebrew). Sections that
 *    aren't translated yet are hidden (i18nHas). In Spanish, any English left on
 *    the page is recorded in window.I18N_MISSING, for checking.
 *  • Each language's dictionary and content files (i18n-es.js, i18n-he.js…) load
 *    only in that language. A phone that reports Hebrew as "iw" gets Hebrew.
 */

const I18N_LANGS = { en: "English", es: "Español", he: "עברית" };
// Languages offered in Settings (and chosen automatically for a phone in that language).
// "?lang=xx" still opens any language here, for checking.
const I18N_RELEASED = ["en", "es", "he"];
const I18N = { es: null, he: null };
// Right-to-left languages: the page is mirrored (css/style.css uses direction-neutral rules).
const I18N_RTL = ["he"];
// Each language's files (js/<name>-<lang>.js), loaded only in that language.
const I18N_FILES = {
  es: ["i18n", "glossary", "mitzvot", "content", "parsha", "prep", "quiz", "prayers"],
  he: ["i18n", "glossary", "mitzvot", "content", "parsha", "prep", "quiz", "prayers"]
};

const LANG = (() => {
  const ok = (l) => !!I18N_LANGS[l];
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (ok(q)) { sessionStorage.setItem("omad_lang_preview", q); return q; }
    const preview = sessionStorage.getItem("omad_lang_preview");
    if (ok(preview)) return preview;
  } catch (e) { /* ignore */ }
  try {
    const s = JSON.parse(localStorage.getItem("omad_settings_v1") || "{}");
    if (ok(s.lang) && I18N_RELEASED.includes(s.lang)) return s.lang;
    if (s.lang === "en") return "en";
  } catch (e) { /* ignore */ }
  let phone = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  if (phone === "iw") phone = "he"; // older Android phones report Hebrew by its old code
  return I18N_RELEASED.includes(phone) ? phone : "en";
})();

/** For toLocaleDateString / toLocaleTimeString: undefined keeps the reader's own English format. */
const LOCALE = LANG === "en" ? undefined : LANG;

document.documentElement.lang = LANG;
if (I18N_RTL.includes(LANG)) document.documentElement.dir = "rtl";
if (LANG !== "en") {
  // The dictionary and the content in LANG, before the page's other scripts run
  // (same-origin, during parsing): i18n (the interface), glossary (its words),
  // mitzvot (the everyday mitzvot), content (the day's occasions), parsha (the
  // weekly portions), prep (the get-ready guides), quiz, prayers (the blessings'
  // and prayers' words). A language lists only the files it has so far.
  (I18N_FILES[LANG] || ["i18n"]).forEach(f => document.write(`<script src="js/${f}-${LANG}.js"><\/script>`));
}

const I18N_DONE = new Set();          // text t() already produced in LANG
window.I18N_MISSING = new Map();      // English text still showing → where

function i18nNorm(s) { return String(s).replace(/\s+/g, " ").trim(); }

/** Content already written in LANG (strings, arrays, objects — all the way down):
 *  the page translator leaves it as it is. */
function i18nMark(v) {
  if (typeof v === "string") I18N_DONE.add(i18nNorm(v));
  else if (Array.isArray(v)) v.forEach(i18nMark);
  else if (v && typeof v === "object") Object.values(v).forEach(i18nMark);
}

/** A translated field that may be a function of the day (ctx => text): what it
 *  returns is marked as already in LANG too. */
function i18nKeep(v) {
  if (typeof v !== "function") { i18nMark(v); return v; }
  return function (...args) { const r = v.apply(this, args); i18nMark(r); return r; };
}

/** A list (e.g. sources) with each item translated, joined: t() for each, and the whole marked as done. */
function tList(items, sep) {
  const out = (items || []).map(s => t(s)).join(sep);
  if (LANG !== "en") I18N_DONE.add(i18nNorm(out));
  return out;
}

/** A content table in LANG, e.g. i18nTable("MITZVOT") → MITZVOT_ES in Spanish; null in English. */
function i18nTable(name) {
  if (LANG === "en") return null;
  return window[`${name}_${LANG.toUpperCase()}`] || null;
}

// --- Looking text up: exact, then patterns, then names -------------------------
// A dictionary can have __patterns: [[/^Available from (.+)$/, "Disponible desde $1"], …]
// (the captured parts are translated in turn — a time stays a time, "Shabbat"
// becomes "Shabat"), and __names: { "Shabbat": "Shabat", … } — Jewish names,
// months and Bible books, replaced as whole words wherever they appear in a part.

let i18nNameRe = null;
function i18nNames(s) {
  const d = I18N[LANG];
  if (!d || !d.__names) return s;
  if (!i18nNameRe) {
    const keys = Object.keys(d.__names).sort((a, b) => b.length - a.length)
      .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/['’]/g, "['’]"));
    i18nNameRe = new RegExp(`(^|[^A-Za-z])(${keys.join("|")})(?![A-Za-z])`, "g");
  }
  return s.replace(i18nNameRe, (m, pre, name) => pre + (d.__names[name] || d.__names[name.replace(/’/g, "'")] || d.__names[name.replace(/'/g, "’")] || name));
}

/** Only names, numbers and punctuation (nothing left to translate)? */
function i18nOnlyNames(s) {
  const d = I18N[LANG];
  const same = (d && d.__same) || [];
  let rest = i18nNames(s);
  // Longest first, so "Shabat Zajor" goes before "Shabat".
  // The visitor's own city is a name too ("Horarios para Buenos Aires").
  let city = null;
  try { city = currentSettings && currentSettings.location && currentSettings.location.name; } catch (e) { /* not set up yet */ }
  if (!city) { // pages without the settings panel: the saved city
    try { const s = JSON.parse(localStorage.getItem("omad_settings_v1") || "{}"); city = s.location && s.location.name; } catch (e) { /* ignore */ }
  }
  const known = same.concat(d && d.__names ? Object.values(d.__names) : [], city ? [city] : []).sort((a, b) => b.length - a.length);
  known.forEach(w => { rest = rest.split(w).join(" "); });
  return !/[A-Za-z]{2,}/.test(rest.replace(/\b(AM|PM)\b/g, ""));
}

/** The text in LANG: exact, then a pattern, then (for names only) the names. Else null. */
function i18nLookup(k, depth) {
  const d = I18N[LANG];
  if (!d) return null;
  depth = depth || 0;
  if (typeof d[k] === "string") return d[k];
  if (depth < 4) {
    for (const [re, rep] of d.__patterns || []) {
      const m = re.exec(k);
      if (!m) continue;
      const part = (s) => i18nPart(s, depth + 1);
      const strict = (s) => i18nLookup(i18nNorm(s), depth + 1); // null if it can't be translated
      const out = typeof rep === "function" ? rep(m, part, strict) : rep.replace(/\$(\d)/g, (x, i) => part(m[i]));
      if (out != null) return out; // a pattern may decline (null): try the next
    }
  }
  if (i18nOnlyNames(k)) return i18nNames(k);
  return null;
}

/** A piece of a longer text: translated if we can, else left as it is (a time, a name). */
function i18nPart(s, depth) {
  if (s == null) return "";
  const k = i18nNorm(s);
  if (!k) return s;
  const hit = i18nLookup(k, depth);
  if (hit != null) return hit;
  // Left as it is: fine for a time or a name, but real English is reported.
  if (!i18nNeutral(k) && !i18nOnlyNames(k)) i18nMiss(k, "part of a longer text");
  return i18nNames(k);
}

/** The text in LANG ("{name}" placeholders filled from params). English if there's none. */
function t(text, params) {
  let out = text;
  if (LANG !== "en" && I18N[LANG]) {
    const hit = i18nLookup(i18nNorm(text));
    if (hit != null) out = hit;
    else i18nMiss(text, "t()");
  }
  if (params) out = out.replace(/\{(\w+)\}/g, (m, k) => (params[k] != null ? params[k] : m));
  if (LANG !== "en") I18N_DONE.add(i18nNorm(out));
  return out;
}

/** Is this piece of content available in LANG? (English: always.) */
function i18nHas(key) {
  if (LANG === "en") return true;
  const d = I18N[LANG];
  return !!(d && d.__sections && d.__sections.includes(key));
}

let I18N_VALUES = null;
/** Text that is already in LANG (a dictionary value). */
function i18nIsDone(k) {
  if (I18N_DONE.has(k)) return true;
  if (!I18N_VALUES && I18N[LANG]) I18N_VALUES = new Set(Object.values(I18N[LANG]).filter(v => typeof v === "string").map(i18nNorm));
  return !!(I18N_VALUES && I18N_VALUES.has(k));
}

function i18nMiss(text, where) {
  const k = i18nNorm(text);
  if (!k || i18nIsDone(k)) return;
  if (!window.I18N_MISSING.has(k)) window.I18N_MISSING.set(k, where);
}

// --- Sections not translated yet: hidden ---------------------------------------
// A section shows in a language once its key is in that dictionary's __sections.

const I18N_SECTIONS = {
  "today-more": "#today-more",                         // a thought for today, more about today
  "next-step": ".next-step",                           // your next step this week
  family: ".family-corner",                            // for the kids / teens
  newsletter: "#newsletter-container",
  quiz: "#tl-quiz, details.tl-how--quiz",
  prep: ".ds-ready, .ds-sheet-overlay, .ds-sheet",      // "Get ready" guides
  print: ".ds-print",
  "mitzvah-of-day": "#tl-daily-mitzvah",
  // "How to do it" in the timeline — prayers and day guides (mitzvot: "mitzvot" below)
  "tl-how": "details.tl-how:not(.tl-how--mitzvah):not(.tl-how--daily-mitzvah):not(.tl-how--quiz), .now-btn--primary:not(.now-btn--mitzvah)",
  mitzvot: "a[data-page='mitzvot'], details.tl-how--mitzvah, details.tl-how--daily-mitzvah, .now-btn--mitzvah",
  glossary: "a[data-page='glossary'], .sb-gloss",
  "parsha-summary": ".tr-summary, .tr-card--summary"
};
// Whole pages that aren't translated yet show a short note instead.
const I18N_PAGES = { mitzvot: "mitzvot", glossary: "glossary" };

function i18nHiddenSelector() {
  return Object.keys(I18N_SECTIONS).filter(k => !i18nHas(k)).map(k => I18N_SECTIONS[k]).join(", ");
}

if (LANG !== "en") {
  document.addEventListener("DOMContentLoaded", () => {
    const hide = i18nHiddenSelector();
    if (hide) {
      const st = document.createElement("style");
      st.textContent = `${hide} { display: none !important; }`;
      document.head.appendChild(st);
    }
    const page = document.body.dataset.page;
    if (I18N_PAGES[page] && !i18nHas(I18N_PAGES[page])) {
      const main = document.querySelector("main");
      if (main) {
        // The page still draws itself (its scripts expect their elements): hide that, show the note.
        main.setAttribute("data-i18n-skip", "");
        const st = document.createElement("style");
        st.textContent = "main > :not(.i18n-soon) { display: none !important; } .i18n-soon { padding: 32px 0; } .i18n-soon h1 { font-family: Fraunces, Georgia, serif; color: var(--flag-blue-deep); }";
        document.head.appendChild(st);
        const box = document.createElement("section");
        box.className = "i18n-soon";
        const h = document.createElement("h1");
        h.textContent = t("Coming soon in your language");
        const p = document.createElement("p");
        p.textContent = t("This section isn't available in your language yet. We're working on it.");
        const a = document.createElement("a");
        a.href = "./";
        a.textContent = t("← Back to Today");
        box.append(h, p, a);
        main.appendChild(box);
      }
    }
  }, { once: true });
}

// --- Translating the page as it appears ---------------------------------------

// Never translated: Hebrew, transliterations, user input, code. ("body [lang='he']": Hebrew
// inside a page — a Hebrew page's own <html lang="he" dir="rtl"> is translated as usual.)
// (.tr-en: the Torah translation, already in the reader's language from Sefaria.)
// (.gl-term, .gl-card: glossary words and cards, already in the reader's language.)
const I18N_SKIP = "script, style, code, pre, textarea, input, select, body [lang='he'], body [dir='rtl'], .hb-tr, [data-i18n-skip], .gl-pop, .tr-en, .tr-notes, .gl-term, .gl-card, .gl-today-chips, .gl-meaning";
const I18N_SKIP_ATTRS = I18N_SKIP.replace("textarea, input, select, ", "");
const I18N_ATTRS = ["placeholder", "aria-label", "title", "alt"];
const i18nSeen = new WeakSet();

/** Text that isn't language: times, numbers, punctuation, emoji, single letters. */
function i18nNeutral(s) {
  return !/[A-Za-z]{2,}/.test(s.replace(/\b(AM|PM|am|pm)\b/g, ""));
}

let i18nHiddenSel = null;
/** Inside a section that isn't shown in this language (not "missing", just hidden). */
function i18nInHidden(el) {
  if (i18nHiddenSel === null) i18nHiddenSel = i18nHiddenSelector();
  return !!i18nHiddenSel && !!el.closest(i18nHiddenSel);
}

function i18nTextNode(n) {
  if (i18nSeen.has(n)) return;
  // Pieces of text the glossary split around an underlined word: already translated.
  if (typeof glDone !== "undefined" && glDone.has(n)) return;
  const raw = n.nodeValue;
  const k = i18nNorm(raw);
  if (!k || i18nNeutral(k)) return;
  const p = n.parentElement;
  if (!p || p.closest(I18N_SKIP)) return;
  if (i18nInHidden(p)) return;
  if (i18nIsDone(k)) return; // already in LANG
  const hit = i18nLookup(k);
  if (hit != null) {
    const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    i18nSeen.add(n);
    I18N_DONE.add(i18nNorm(hit));
    if (hit !== k) n.nodeValue = lead + hit + trail;
    return;
  }
  i18nMiss(k, i18nWhere(p));
}

function i18nAttrs(el) {
  const d = I18N[LANG] || {};
  if (i18nInHidden(el)) return;
  // Form fields keep what's typed in them, but their placeholder and label are translated.
  if (el.closest && el.closest(I18N_SKIP_ATTRS)) return;
  I18N_ATTRS.forEach(a => {
    const v = el.getAttribute && el.getAttribute(a);
    if (!v || i18nNeutral(v)) return;
    const k = i18nNorm(v);
    if (i18nIsDone(k)) return;
    const hit = i18nLookup(k);
    if (hit != null) { I18N_DONE.add(i18nNorm(hit)); if (hit !== v) el.setAttribute(a, hit); }
    else i18nMiss(k, `${i18nWhere(el)} [${a}]`);
  });
}

function i18nWhere(el) {
  const parts = [];
  for (let e = el; e && e !== document.body && parts.length < 3; e = e.parentElement) {
    parts.unshift(e.tagName.toLowerCase() + (e.id ? `#${e.id}` : e.classList[0] ? `.${e.classList[0]}` : ""));
  }
  return parts.join(" > ");
}

function i18nWalk(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) { i18nTextNode(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (root.closest && root.closest(I18N_SKIP)) return;
  i18nAttrs(root);
  root.querySelectorAll("*").forEach(i18nAttrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = [];
  while (w.nextNode()) list.push(w.currentNode);
  list.forEach(i18nTextNode);
}

if (LANG !== "en") {
  document.addEventListener("DOMContentLoaded", () => {
    if (document.title) document.title = t(document.title);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(desc.getAttribute("content")));
    // Paragraphs with markup inside (bold words mid-sentence) are translated whole.
    const html = (I18N[LANG] && I18N[LANG].__html) || {};
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const v = html[el.getAttribute("data-i18n-html")];
      if (v) { el.innerHTML = v; el.setAttribute("data-i18n-skip", ""); }
    });
    i18nWalk(document.body);
    new MutationObserver(muts => muts.forEach(m => {
      if (m.type === "characterData") { i18nSeen.delete(m.target); i18nTextNode(m.target); return; }
      if (m.type === "attributes") { i18nAttrs(m.target); return; }
      m.addedNodes.forEach(i18nWalk);
    })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: I18N_ATTRS });
  }, { once: true });
}

/** Transliteration as a Spanish reader would say it: "ch" (as in Bach) is written "j". */
function i18nTranslit(s) {
  if (LANG !== "es" || !s) return s;
  return String(s).replace(/ch/g, "j").replace(/Ch/g, "J").replace(/CH/g, "J");
}
