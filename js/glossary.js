/**
 * glossary.js — tap (or hover) any Jewish word for a short explanation.
 *
 *  • Finds glossary words (glossary-data.js) in the app's own text as pages
 *    render and gives them a soft dotted underline — only the first time a word
 *    appears in each card, so the page stays calm. Headings, links, buttons,
 *    Hebrew, transliterations and the prayer texts themselves are left alone.
 *  • A word card: the word, its Hebrew, how to say it, what it means, why it
 *    matters, how your community does it (by nusach) and related words.
 *  • On the Today page, remembers which words appear today, for the Glossary
 *    page's "Words in today's view".
 *  • Underlining is on by default, except for "Just reminders" visitors; the
 *    Settings switch changes it (settings.glossary). The Glossary page is always there.
 */

const GL_TODAY_KEY = "omad_gloss_today_v1";

// Never underline inside these. (Card titles — h3 and smaller — are fine; page
// and section headings are not.)
const GL_SKIP = [
  "input", "textarea", "select", "option",
  "h1", "h2", "script", "style", "code", "pre", "svg", "noscript",
  "body [lang='he']", "body [dir='rtl']", "[data-no-gloss]", // Hebrew inside a page (a Hebrew page itself is scanned)
  ".gl-term", ".gl-pop", ".site-bar", ".tab-bar", ".site-footer", ".tl-tag", ".update-banner",
  ".hb", ".sd-text", ".tr-text", ".pt-line", ".ts-head", ".install-hint", ".reminder-toast"
].join(",");

// Words inside these buttons are underlined too, but tapping still does the
// button's own job: hover (computer) or press and hold (phone) shows the word.
const GL_IN_BUTTON = ".day-note, .ds-chip";

/** Leave this text alone? */
function glSkipped(el) {
  if (el.closest(GL_SKIP)) return true;
  const b = el.closest("a, button, label, summary");
  return !!b && !b.matches(GL_IN_BUTTON);
}

// A "card": each word is underlined once inside one of these.
const GL_SCOPE = [
  ".tl-item", ".tl-card", ".prayer-card", ".guide-card", ".prep-card", ".mz-card", ".now-card",
  ".torah-card", ".tr-card", ".zp-card", ".times-card", ".quiz-card", ".day-note", ".ds-chip",
  ".ds-sheet", ".pc-item", ".sd-note", ".sd-today", ".settings-section", ".onboarding-modal",
  ".newsletter-card", ".prayer-changes-card", ".morning-mitzvot-card", ".dg-item", ".pt-box",
  ".card", "section", "article", "main", "body"
].join(",");

let GL_BY_ID = null;
let GL_LOOKUP = null;
let GL_RE = null;

/** A label in the reader's language (i18n.js). */
function glT(s, params) { return typeof t === "function" ? t(s, params) : s; }

/** In another language, each entry takes that language's words, pronunciation,
 *  meaning and customs (glossary-es.js: GLOSSARY_ES). An entry not translated yet is
 *  left out, so nothing shows in English. The English spellings stay for search. */
let glLocalized = false;
function glLocalize() {
  if (glLocalized) return;
  glLocalized = true;
  if (typeof LANG === "undefined" || LANG === "en" || typeof GLOSSARY === "undefined") return;
  const tr = typeof i18nTable === "function" ? i18nTable("GLOSSARY") : null; // GLOSSARY_ES, GLOSSARY_HE…
  const heb = LANG === "he"; // the words are already Hebrew: no separate Hebrew line, no "how to say it"
  for (let i = GLOSSARY.length - 1; i >= 0; i--) {
    const e = GLOSSARY[i];
    const x = tr && tr[e.id];
    if (!x) { GLOSSARY.splice(i, 1); continue; }
    e.tEn = e.t;
    e.t = x.t.split("|");
    e.say = heb ? "" : x.say || "";
    if (heb) { e.heWord = e.he; e.he = ""; }
    e.def = x.def;
    e.why = x.why || "";
    e.cust = x.cust || undefined;
    e.more = x.more || undefined; // the "Learn more" pages are in English
  }
}

function glBuild() {
  if (GL_RE) return;
  glLocalize();
  GL_BY_ID = new Map();
  GL_LOOKUP = new Map();
  const all = [];
  (typeof GLOSSARY !== "undefined" ? GLOSSARY : []).forEach(e => {
    GL_BY_ID.set(e.id, e);
    e.t.forEach(t => {
      const k = t.toLowerCase();
      if (!GL_LOOKUP.has(k)) { GL_LOOKUP.set(k, e.id); all.push(t); }
    });
  });
  all.sort((a, b) => b.length - a.length); // longest first: "Lag BaOmer" before "Omer"
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]");
  // Letters include accented ones, so "Shabat" isn't found inside "Shabatón" and "Torá" ends cleanly.
  // No words (a language whose glossary isn't translated yet): a pattern that never
  // matches — an empty one would match the empty string, and the exec() loops never end.
  // Hebrew words take prefixes (ו ה ב ל מ ש כ — "בשבת", "והשבת"): they go in the first group,
  // so only the word itself is underlined. Prefixes come in a set order — ו, then ש (כש/מש), then
  // one of ב ל מ כ, then ה ("ובשבת", "כשהשבת", "מהשבת") — so "בוגרים" isn't ב+ו+"גרים".
  // Each one optional and tried without first: "המן" is Haman, not ה + "מן".
  GL_RE = !all.length ? /(?!)/g : LANG === "he"
    ? new RegExp(`((?:^|[^\\u05D0-\\u05EA׳״"'])ו??(?:[כמ]?ש)??[בלמכ]??ה??)(${all.map(esc).join("|")})(?![\\u05D0-\\u05EA])`, "g")
    : new RegExp(`(^|[^A-Za-zÀ-ÿ'’])(${all.map(esc).join("|")})(?![A-Za-zÀ-ÿ])`, "gi");
}

function glEntry(id) { glBuild(); return GL_BY_ID.get(id) || null; }

/** The entry for a word as it appears in the text — or null (e.g. "bo" for the parsha "Bo"). */
function glMatch(word) {
  glBuild();
  const id = GL_LOOKUP.get(word.toLowerCase().replace(/’/g, "'"));
  if (!id) return null;
  const e = GL_BY_ID.get(id);
  if (e.cs && !e.t.includes(word.replace(/’/g, "'"))) return null;
  return e;
}

/** All glossary entries mentioned in a piece of text, in order of first appearance. */
function glFindIn(text) {
  glBuild();
  const out = [];
  const seen = new Set();
  GL_RE.lastIndex = 0;
  let m;
  while ((m = GL_RE.exec(text || ""))) {
    const e = glMatch(m[2]);
    if (e && !seen.has(e.id)) { seen.add(e.id); out.push(e); }
  }
  return out;
}

/** Underline words? An explicit Settings choice wins; otherwise on for everyone
 *  except "Just reminders" visitors. */
function glEnabled() {
  // The glossary's words and cards are English: off in a language that doesn't have them yet.
  if (typeof i18nHas === "function" && !i18nHas("glossary")) return false;
  const s = typeof getSettings === "function" ? getSettings() : {};
  if (typeof s.glossary === "boolean") return s.glossary;
  const p = typeof getProfile === "function" ? getProfile() : null;
  return !(p && p.reason === "jewish-reminders");
}

/** Older code passes text through here before setting innerHTML; the words
 *  themselves are now underlined by the page scan below. */
function glossify(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function glSlug(id) { return `glossary.html#${encodeURIComponent(id)}`; }

function glCap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

// --- How your community does it ----------------------------------------

const GL_COMMUNITY_NAMES = {
  ashkenazi: "Ashkenazi",
  sefard: "Chassidic (Nusach Sefard)",
  sephardi: "Sephardi / Mizrahi",
  chabad: "Chabad"
};

/** [{label, text}] — your own nusach's custom only; side by side for "Not sure",
 *  "Other" or "Show me everything"; nothing if no nusach was chosen (as the rest of the app). */
function glCustoms(entry, profile) {
  const cust = entry && entry.cust;
  if (!cust) return [];
  const n = profile && profile.nusach;
  const all = n === "unsure" || n === "other" || (profile && profile.showAll);
  if (all) {
    return Object.keys(GL_COMMUNITY_NAMES).filter(k => cust[k]).map(k => ({ label: GL_COMMUNITY_NAMES[k], text: cust[k] }));
  }
  if (!profile || !profile.community) return [];
  const key = n === "sefard" ? (cust.sefard ? "sefard" : "ashkenazi") : profile.community;
  return cust[key] ? [{ label: n === "sefard" ? GL_COMMUNITY_NAMES.sefard : GL_COMMUNITY_NAMES[key], text: cust[key], own: true }] : [];
}

// --- Underlining --------------------------------------------------------

const glDone = new WeakSet();   // text nodes already scanned (or made by us)

function glMakeTerm(entry, text, inButton) {
  // Inside a button (a chip), a plain span: the chip keeps its own tap.
  const b = document.createElement(inButton ? "span" : "button");
  if (inButton) b.className = "gl-term gl-term--in";
  else { b.type = "button"; b.className = "gl-term"; }
  b.dataset.g = entry.id;
  b.textContent = text;
  if (!inButton) {
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-expanded", "false");
  }
  return b;
}

// Titles and chips: a word is underlined there even if the card shows it again
// below. (Below the title, the "what it is" line counts, so the body stays calm.)
const GL_TITLE = ".tl-title, .day-note, .ds-chip";

function glUsedIn(scope, id, titleZone) {
  const found = [...(titleZone || scope).querySelectorAll(`.gl-term[data-g="${id}"]`)];
  return titleZone ? found.length > 0 : found.some(t => !t.closest(GL_TITLE));
}

function glWrapText(node) {
  const text = node.nodeValue;
  const parent = node.parentElement;
  if (!parent) return;
  const scope = parent.closest(GL_SCOPE) || document.body;
  const inButton = !!parent.closest(GL_IN_BUTTON);
  const titleZone = parent.closest(GL_TITLE);
  GL_RE.lastIndex = 0;
  let m;
  let last = 0;
  let frag = null;
  const local = new Set();
  while ((m = GL_RE.exec(text))) {
    const word = m[2];
    const e = glMatch(word);
    if (!e || local.has(e.id)) continue;
    if (glUsedIn(scope, e.id, titleZone)) continue;
    local.add(e.id);
    const start = m.index + m[1].length;
    if (!frag) frag = document.createDocumentFragment();
    // Hebrew prefix letters written onto the word (ה, ו, ב, ל, מ, ש, כ — "התפילות") stay
    // on the same line as it: the term is a button, and a line may break before one.
    const before = start > last ? text.slice(last, start) : "";
    const glued = (before.match(/[א-ת]+$/) || [""])[0];
    if (before.length > glued.length) {
      const t = document.createTextNode(before.slice(0, before.length - glued.length));
      glDone.add(t);
      frag.appendChild(t);
    }
    if (glued) {
      const glue = document.createElement("span");
      glue.className = "gl-glue";
      const t = document.createTextNode(glued);
      glDone.add(t);
      glue.appendChild(t);
      glue.appendChild(glMakeTerm(e, word, inButton));
      frag.appendChild(glue);
      last = start + word.length;
      continue;
    }
    frag.appendChild(glMakeTerm(e, word, inButton));
    last = start + word.length;
  }
  if (!frag) return;
  if (last < text.length) {
    const t = document.createTextNode(text.slice(last));
    glDone.add(t);
    frag.appendChild(t);
  }
  parent.replaceChild(frag, node);
}

function glScan(root) {
  if (!root || !glEnabled()) return;
  glBuild();
  if (root.nodeType === Node.TEXT_NODE) root = root.parentElement;
  if (!root || !root.isConnected || (root.closest && glSkipped(root))) return;
  const nodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (glDone.has(n)) return NodeFilter.FILTER_REJECT;
      glDone.add(n);
      if (!n.nodeValue || n.nodeValue.length < 2 || !(LANG === "he" ? /[א-ת]/ : /[A-Za-z]/).test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if (!p || glSkipped(p)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(glWrapText);
}

// Pages render in pieces; scan what's added, a moment later.
let glPending = new Set();
let glTimer = null;
function glQueue(node) {
  glPending.add(node);
  if (glTimer) return;
  glTimer = setTimeout(() => {
    glTimer = null;
    const list = [...glPending];
    glPending = new Set();
    list.forEach(n => { if (n.isConnected) glScan(n); });
    glRememberToday();
  }, 60);
}

// --- Words in today's view (Today page) ---------------------------------

function glLocalISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

let glTodayTimer = null;
function glRememberToday() {
  if (document.body.dataset.page !== "today") return;
  // Only while the page shows today (not a day picked on the strip).
  if (typeof viewingDate !== "undefined" && viewingDate && typeof realToday !== "undefined" && realToday &&
      viewingDate.getTime() !== realToday.getTime()) return;
  clearTimeout(glTodayTimer);
  glTodayTimer = setTimeout(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const ids = glFindIn(main.innerText).map(e => e.id);
    if (!ids.length) return;
    try { localStorage.setItem(GL_TODAY_KEY, JSON.stringify({ date: glLocalISO(new Date()), ids })); } catch (e) { /* ignore */ }
  }, 800);
}

/** Today's words, if the Today page was opened today. */
function glTodayIds() {
  try {
    const v = JSON.parse(localStorage.getItem(GL_TODAY_KEY) || "null");
    if (v && v.date === glLocalISO(new Date()) && Array.isArray(v.ids)) return v.ids.filter(id => glEntry(id));
  } catch (e) { /* ignore */ }
  return [];
}

// --- The word card ------------------------------------------------------

let glPop = null;
let glAnchor = null;
let glHoverTimer = null;
let glLeaveTimer = null;
let glPinned = false;
let glSuppressClick = 0;

function glEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** The card's inside — shared with the Glossary page. `onRelated(id)` handles a
 *  tap on a related word (in the popup: show that word; on the page: jump to it). */
function glCardBody(entry, opts) {
  opts = opts || {};
  const box = glEl("div", "gl-card");
  const head = glEl("div", "gl-card-head");
  head.appendChild(glEl(opts.headTag || "strong", "gl-card-term", glCap(entry.t[0])));
  if (entry.he) {
    const he = glEl("span", "gl-card-he", entry.he);
    he.lang = "he";
    he.dir = "rtl";
    head.appendChild(he);
  }
  box.appendChild(head);
  const others = entry.t.slice(1).filter(t => !/['’]s$/.test(t) && t.toLowerCase() !== entry.t[0].toLowerCase());
  if (opts.showAliases && others.length) box.appendChild(glEl("p", "gl-card-aka", glT("Also: {words}", { words: others.join(", ") })));
  if (entry.say) {
    const say = glEl("p", "gl-card-say");
    say.appendChild(glEl("span", "gl-card-k", glT("Say it:") + " "));
    say.appendChild(glEl("span", null, entry.say));
    box.appendChild(say);
  }
  box.appendChild(glEl("p", "gl-card-def", entry.def));
  if (entry.why) {
    const why = glEl("p", "gl-card-why");
    why.appendChild(glEl("span", "gl-card-k", glT("Why it matters:") + " "));
    why.appendChild(document.createTextNode(entry.why));
    box.appendChild(why);
  }
  const profile = typeof getProfile === "function" ? getProfile() : null;
  const customs = glCustoms(entry, profile);
  if (customs.length) {
    const c = glEl("div", "gl-card-cust");
    customs.forEach(x => {
      const p = glEl("p");
      p.appendChild(glEl("span", "gl-card-k", x.own ? glT("Your custom ({label}):", { label: glT(x.label) }) + " " : glT(x.label) + ": "));
      p.appendChild(document.createTextNode(x.text));
      c.appendChild(p);
    });
    box.appendChild(c);
  }
  const rel = entry.rel.map(glEntry).filter(Boolean).slice(0, 4);
  if (rel.length) {
    const r = glEl("div", "gl-card-rel");
    r.appendChild(glEl("span", "gl-card-k", glT("Related:") + " "));
    rel.forEach(e => {
      const b = glEl(opts.relLinks ? "a" : "button", "gl-rel", glCap(e.t[0]));
      if (opts.relLinks) b.href = `#${encodeURIComponent(e.id)}`;
      else b.type = "button";
      b.addEventListener("click", (ev) => { if (opts.onRelated) { ev.preventDefault(); opts.onRelated(e.id); } });
      r.appendChild(b);
    });
    box.appendChild(r);
  }
  if (entry.more && opts.showMore) {
    const a = glEl("a", "gl-card-more", glT("Learn more →"));
    a.href = entry.more;
    a.target = "_blank";
    a.rel = "noopener";
    box.appendChild(a);
  }
  return box;
}

/** "What it is" for the words in a title (up to `max`), shown first when a chip
 *  or a timeline item opens — so one tap gives both what it is and what to do.
 *  Each word stays tappable for its full card. Null when there are none, or
 *  when "Explain Jewish words" is off. */
function glMeaning(text, max, skipWhole) {
  if (!glEnabled()) return null;
  text = glT(text); // titles are written in English; the words are found in the reader's language
  // skipWhole: a chip that IS the word ("Yud-Tes Kislev") already explains itself.
  const whole = String(text || "").trim().toLowerCase();
  const entries = glFindIn(text).filter(e => !(skipWhole && e.t.some(t => t.toLowerCase() === whole))).slice(0, max || 2);
  if (!entries.length) return null;
  const box = glEl("div", "gl-meaning");
  box.dataset.noGloss = "";
  entries.forEach(e => {
    const p = glEl("p");
    p.appendChild(glMakeTerm(e, glCap(e.t[0]), false));
    if (e.he) {
      const he = glEl("span", "gl-meaning-he", e.he);
      he.lang = "he";
      he.dir = "rtl";
      p.appendChild(document.createTextNode(" "));
      p.appendChild(he);
    }
    if (e.say) p.appendChild(glEl("span", "gl-meaning-say", ` · ${e.say}`));
    p.appendChild(document.createTextNode(` — ${e.def}`));
    box.appendChild(p);
  });
  return box;
}

function glClose() {
  clearTimeout(glHoverTimer);
  clearTimeout(glLeaveTimer);
  if (glPop) glPop.remove();
  if (glAnchor) glAnchor.setAttribute("aria-expanded", "false");
  glPop = null;
  glAnchor = null;
  glPinned = false;
}

function glPlace() {
  if (!glPop || !glAnchor) return;
  const r = glAnchor.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const w = glPop.offsetWidth;
  const h = glPop.offsetHeight;
  const rtl = document.documentElement.dir === "rtl"; // right-to-left: line up with the word's right edge
  const left = Math.max(12, Math.min(rtl ? r.right - w : r.left, vw - w - 12));
  const below = window.innerHeight - r.bottom;
  const top = below < h + 16 && r.top > h + 16 ? r.top - h - 8 : r.bottom + 8;
  glPop.style.left = `${left + window.scrollX}px`;
  glPop.style.top = `${top + window.scrollY}px`;
}

function glShow(anchor, id, pinned) {
  const entry = glEntry(id);
  if (!entry) return;
  if (glPop && glAnchor === anchor) { if (pinned) glPinned = true; glFill(entry); return; }
  glClose();
  glPop = glEl("div", "gl-pop");
  glPop.setAttribute("role", "dialog");
  glPop.addEventListener("mouseenter", () => clearTimeout(glLeaveTimer));
  glPop.addEventListener("mouseleave", () => { if (!glPinned) glLeaveTimer = setTimeout(glClose, 250); });
  document.body.appendChild(glPop);
  glAnchor = anchor;
  glPinned = !!pinned;
  anchor.setAttribute("aria-expanded", "true");
  glFill(entry);
}

function glFill(entry) {
  glPop.innerHTML = "";
  glPop.setAttribute("aria-label", entry.t[0]);
  const close = glEl("button", "gl-pop-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", glT("Close"));
  close.addEventListener("click", glClose);
  glPop.appendChild(close);
  glPop.appendChild(glCardBody(entry, {
    onRelated: (id) => { glPinned = true; const e = glEntry(id); if (e) { glFill(e); glPlace(); } }
  }));
  const foot = glEl("a", "gl-pop-more", glT("See in glossary →"));
  foot.href = glSlug(entry.id);
  glPop.appendChild(foot);
  glPlace();
}

function glInit() {
  if (!document.body.dataset.page) return; // e.g. the tests page
  glBuild();

  document.addEventListener("click", (e) => {
    // The tap that ends a press-and-hold mustn't also open the chip.
    if (Date.now() < glSuppressClick) { e.preventDefault(); e.stopPropagation(); return; }
    const t = e.target.closest && e.target.closest(".gl-term");
    // A word inside a chip: the tap belongs to the chip.
    if (t && !t.classList.contains("gl-term--in")) {
      e.preventDefault();
      e.stopPropagation();
      if (glAnchor === t && glPinned) { glClose(); return; }
      glShow(t, t.dataset.g, true);
      return;
    }
    if (glPop && !glPop.contains(e.target)) glClose();
  }, true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && glPop) { const a = glAnchor; glClose(); if (a) a.focus(); }
  });
  // Close on a real resize, not when a phone's address bar slides away.
  let glWidth = window.innerWidth;
  window.addEventListener("resize", () => { if (window.innerWidth !== glWidth) { glWidth = window.innerWidth; glClose(); } });

  // Phones: press and hold a word inside a chip to see it (a tap opens the chip).
  let lpTimer = null;
  let lpStart = null;
  const lpCancel = () => { clearTimeout(lpTimer); lpTimer = null; };
  document.addEventListener("touchstart", (e) => {
    const t = e.target.closest && e.target.closest(".gl-term--in");
    if (!t || e.touches.length !== 1) return;
    lpStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    lpCancel();
    lpTimer = setTimeout(() => {
      lpTimer = null;
      glSuppressClick = Date.now() + 800;
      glShow(t, t.dataset.g, true);
      try { if (navigator.vibrate) navigator.vibrate(10); } catch (err) { /* ignore */ }
    }, 450);
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (!lpTimer || !lpStart) return;
    const p = e.touches[0];
    if (Math.abs(p.clientX - lpStart.x) > 10 || Math.abs(p.clientY - lpStart.y) > 10) lpCancel();
  }, { passive: true });
  document.addEventListener("touchend", lpCancel, { passive: true });
  document.addEventListener("touchcancel", lpCancel, { passive: true });
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest && e.target.closest(".gl-term--in")) e.preventDefault();
  });

  // Hover cards only with a real mouse (checked each time: a tablet may gain one).
  const canHover = () => window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  {
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest && e.target.closest(".gl-term");
      if (!t || !canHover()) return;
      clearTimeout(glLeaveTimer);
      if (glPinned || glAnchor === t) return;
      clearTimeout(glHoverTimer);
      glHoverTimer = setTimeout(() => glShow(t, t.dataset.g, false), 350);
    });
    document.addEventListener("mouseout", (e) => {
      const t = e.target.closest && e.target.closest(".gl-term");
      if (!t) return;
      clearTimeout(glHoverTimer);
      if (!glPinned && glAnchor === t) glLeaveTimer = setTimeout(glClose, 250);
    });
  }

  glScan(document.body);
  glRememberToday();
  new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === Node.ELEMENT_NODE && (n.classList.contains("gl-term") || n.classList.contains("gl-pop"))) return;
      if (n.nodeType === Node.TEXT_NODE && glDone.has(n)) return;
      if (n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE) glQueue(n);
    }));
  }).observe(document.body, { childList: true, subtree: true });
}

document.addEventListener("DOMContentLoaded", glInit);
