/**
 * nav.js — the menu bar on every page: the logo (home), the four pages (Today,
 * Torah, Everyday Mitzvot, About) and Settings, plus the phone's bottom bar with
 * the same four pages. The markup is in each page; this marks the current page,
 * adds the tab icons, shows the saved city under "Settings" and opens the
 * settings panel from any page.
 *
 * Each page says which one it is with <body data-page="today|torah|mitzvot|about">.
 * A page can set window.onSettingsChanged to refresh itself after a settings
 * change; otherwise the page reloads.
 */

const NAV_GEAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>';

/** The saved city under "Settings" (or a nudge to set one). */
function updateNavSettings() {
  const small = document.getElementById("nav-settings-city");
  const btn = document.getElementById("nav-settings");
  if (!small || !btn) return;
  const settings = getSettings();
  const city = settings.location ? settings.location.name : "Set your city";
  small.textContent = city;
  btn.setAttribute("aria-label", `Settings — ${settingsSummary(settings, getProfile())}`);
}

/** Opens the settings panel; after a change, the page refreshes itself. */
function openNavSettings() {
  openSettingsPanel((changed) => {
    updateNavSettings();
    if (!changed) return;
    if (typeof window.onSettingsChanged === "function") window.onSettingsChanged();
    else location.reload();
  });
}

function initNav() {
  const page = document.body.dataset.page || "";
  document.querySelectorAll(".site-bar [data-page], #tab-bar [data-page]").forEach(a => {
    const on = a.dataset.page === page;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.querySelectorAll("#tab-bar a").forEach(a => {
    if (a.querySelector(".tab-icon")) return;
    const label = a.textContent;
    a.innerHTML = `<span class="tab-icon" aria-hidden="true">${getIcon(a.dataset.icon)}</span><span>${label}</span>`;
  });
  const btn = document.getElementById("nav-settings");
  // Phones: the Glossary next to Settings (the bottom bar keeps its five pages).
  if (btn && !document.querySelector(".sb-gloss")) {
    const g = document.createElement("a");
    g.className = "sb-gloss" + (page === "glossary" ? " is-active" : "");
    g.href = "glossary.html";
    g.setAttribute("aria-label", "Glossary of Jewish words");
    // The alphabet's first and last letters, in the reader's alphabet.
    g.innerHTML = `<span aria-hidden="true">${typeof LANG !== "undefined" && LANG === "he" ? "א–ת" : "A–Z"}</span>`;
    btn.parentNode.insertBefore(g, btn);
  }
  if (btn) {
    const gear = btn.querySelector(".sb-gear");
    if (gear && !gear.innerHTML) gear.innerHTML = NAV_GEAR_SVG;
    btn.addEventListener("click", openNavSettings);
  }
  updateNavSettings();
  initCompactBar();
  // Customs chosen earlier that don't match the city: ask where home is (settings.js).
  if (typeof homeQuestionNeeded === "function" && homeQuestionNeeded(getSettings()) && !document.getElementById("settings-overlay")) {
    setTimeout(() => askWhereHome(getSettings(), (changed) => {
      updateNavSettings();
      if (!changed) return;
      if (typeof window.onSettingsChanged === "function") window.onSettingsChanged();
      else location.reload();
    }), 1200);
  }
}

/** The banner shows the tagline at the top of the page and shrinks to a slim bar
 *  once you scroll. Two thresholds (shrink past 80px, grow back only near the top)
 *  so the change in height can't make it flicker. */
function initCompactBar() {
  let compact = false;
  let pending = false;
  const update = () => {
    pending = false;
    const y = window.scrollY;
    const next = compact ? y > 4 : y > 80;
    if (next !== compact) {
      compact = next;
      document.body.classList.toggle("bar-compact", compact);
    }
  };
  window.addEventListener("scroll", () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}

// --- "← Back" and "back to top" ------------------------------------------------
// Following a link inside a page (e.g. "See in glossary" from the timeline)
// remembers where you were. The page you land on shows "← Back to Today" (an
// installed app has no browser back button), and going back scrolls Today to
// the same timeline item.

const NAV_BACK_KEY = "omad_back_v1";
const NAV_RETURN_KEY = "omad_return_v1";
const NAV_PAGE_NAMES = {
  today: "Today", torah: "Torah", siddur: "Siddur", mitzvot: "Everyday Mitzvot",
  zmanim: "Times", glossary: "Glossary", about: "About"
};

function navStore(key, value) {
  try {
    if (value == null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch (e) { /* ignore */ }
}
function navRead(key) {
  try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch (e) { return null; }
}

/** Where on this page the visitor is: the timeline item (or other card with an
 *  id) the link sits in, plus the scroll position as a fallback. */
function navSpotOf(link) {
  const card = link.closest(".tl-item[id], [id^='w-'], section[id], article[id]");
  return { id: card ? card.id : null, y: Math.round(window.scrollY) };
}

function navRememberLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.defaultPrevented) return;
    // Menus and tabs: a fresh start, no "back".
    if (a.closest(".site-bar, .tab-bar, .site-footer, .nav-back")) { navStore(NAV_BACK_KEY, null); return; }
    const to = new URL(a.href, location.href);
    if (to.origin !== location.origin || to.pathname === location.pathname) return;
    const anchor = glAnchorFor(a);
    navStore(NAV_BACK_KEY, {
      from: location.pathname + location.search,
      fromPage: document.body.dataset.page || "",
      to: to.pathname,
      spot: navSpotOf(anchor || a),
      t: Date.now()
    });
  }, true);
}

/** A link inside the word card belongs to the underlined word it came from. */
function glAnchorFor(a) {
  if (!a.closest(".gl-pop")) return null;
  return document.querySelector(".gl-term[aria-expanded='true']");
}

function navRenderBack() {
  const b = navRead(NAV_BACK_KEY);
  if (!b || b.to !== location.pathname || Date.now() - b.t > 60 * 60 * 1000) return;
  const main = document.querySelector("main");
  if (!main || document.querySelector(".nav-back")) return;
  const wrap = document.createElement("div");
  wrap.className = "nav-back";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "nav-back-btn";
  btn.textContent = `← Back to ${NAV_PAGE_NAMES[b.fromPage] || "the last page"}`;
  btn.addEventListener("click", () => {
    navStore(NAV_RETURN_KEY, { path: b.from.split("?")[0], spot: b.spot, t: Date.now() });
    navStore(NAV_BACK_KEY, null);
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (history.length > 1 && ref && ref.origin === location.origin && ref.pathname === b.from.split("?")[0]) history.back();
    else location.href = b.from;
  });
  wrap.appendChild(btn);
  main.prepend(wrap);
}

/** Back on the page we left: scroll to the same item (pages call this once
 *  their content is drawn; the Today page after its timeline). */
function navRestoreSpot() {
  const r = navRead(NAV_RETURN_KEY);
  if (!r || r.path !== location.pathname || Date.now() - r.t > 60 * 1000) return;
  navStore(NAV_RETURN_KEY, null);
  const el = r.spot && r.spot.id && document.getElementById(r.spot.id);
  const bar = document.querySelector(".site-bar");
  const go = () => {
    if (el && el.offsetParent) {
      const top = el.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 12;
      window.scrollTo({ top, behavior: "instant" });
    } else if (r.spot) {
      window.scrollTo({ top: r.spot.y, behavior: "instant" });
    }
  };
  go();
  setTimeout(go, 250); // the menu bar shrinks once the page is scrolled
}

function navInitToTop() {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(btn);
  let pending = false;
  const update = () => {
    pending = false;
    btn.classList.toggle("is-shown", window.scrollY > window.innerHeight * 1.5);
  };
  window.addEventListener("scroll", () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}

document.addEventListener("DOMContentLoaded", initNav);
document.addEventListener("DOMContentLoaded", () => {
  navRememberLinks();
  navRenderBack();
  navInitToTop();
  // Pages without their own call: restore once everything has loaded.
  if (document.body.dataset.page !== "today") window.addEventListener("load", () => setTimeout(navRestoreSpot, 300));
});
// Coming back through the browser's memory (the page wasn't reloaded): it's already in place.
window.addEventListener("pageshow", (e) => { if (e.persisted) navStore(NAV_RETURN_KEY, null); });
