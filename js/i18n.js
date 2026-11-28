/**
 * i18n.js — the app's languages. English is the source; Spanish is the first
 * translation. Loaded first on every page.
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
 *  • The Spanish dictionary (i18n-es.js) is only loaded in Spanish.
 */

const I18N_LANGS = { en: "English", es: "Español" };
// Languages offered in Settings. Spanish joins once its first release is complete.
const I18N_RELEASED = ["en"];
const I18N = { es: null };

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
  const phone = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  return I18N_RELEASED.includes(phone) ? phone : "en";
})();

/** For toLocaleDateString / toLocaleTimeString: undefined keeps the reader's own English format. */
const LOCALE = LANG === "en" ? undefined : LANG;

document.documentElement.lang = LANG;
if (LANG !== "en") {
  // The dictionary, before the page's other scripts run (same-origin, during parsing).
  document.write(`<script src="js/i18n-${LANG}.js"><\/script>`);
}

const I18N_DONE = new Set();          // text t() already produced in LANG
window.I18N_MISSING = new Map();      // English text still showing → where

function i18nNorm(s) { return String(s).replace(/\s+/g, " ").trim(); }

/** The text in LANG ("{name}" placeholders filled from params). English if there's none. */
function t(text, params) {
  let out = text;
  if (LANG !== "en" && I18N[LANG]) {
    const hit = I18N[LANG][i18nNorm(text)];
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

// --- Translating the page as it appears ---------------------------------------

// Never translated: Hebrew, transliterations, user input, code.
const I18N_SKIP = "script, style, code, pre, textarea, input, select, [lang='he'], [dir='rtl'], .hb-tr, [data-i18n-skip], .gl-pop";
const I18N_ATTRS = ["placeholder", "aria-label", "title", "alt"];
const i18nSeen = new WeakSet();

/** Text that isn't language: times, numbers, punctuation, emoji, single letters. */
function i18nNeutral(s) {
  return !/[A-Za-z]{2,}/.test(s.replace(/\b(AM|PM|am|pm)\b/g, ""));
}

function i18nTextNode(n) {
  if (i18nSeen.has(n)) return;
  const raw = n.nodeValue;
  const k = i18nNorm(raw);
  if (!k || i18nNeutral(k)) return;
  const p = n.parentElement;
  if (!p || p.closest(I18N_SKIP)) return;
  const d = I18N[LANG] || {};
  if (d[k] != null) {
    const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    const nn = lead + d[k] + trail;
    i18nSeen.add(n);
    n.nodeValue = nn;
    return;
  }
  if (i18nIsDone(k)) return;
  i18nMiss(k, i18nWhere(p));
}

function i18nAttrs(el) {
  const d = I18N[LANG] || {};
  I18N_ATTRS.forEach(a => {
    const v = el.getAttribute && el.getAttribute(a);
    if (!v || i18nNeutral(v)) return;
    const k = i18nNorm(v);
    if (d[k] != null) el.setAttribute(a, d[k]);
    else if (!i18nIsDone(k)) i18nMiss(k, `${i18nWhere(el)} [${a}]`);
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
