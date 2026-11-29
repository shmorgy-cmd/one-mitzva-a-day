/**
 * glossary-page.js — the Glossary page: every word (glossary-data.js) with
 * search, categories, an A–Z bar and "Words in today's view" (remembered by
 * glossary.js from the Today page). Each word has its own link: glossary.html#tachanun.
 */

let gpCat = "all";
let gpQuery = "";

function gpEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function gpT(s, p) { return typeof t === "function" ? t(s, p) : s; }

// Accents are ignored for sorting, letters and search ("Érev" goes under E, "janucá" finds Janucá).
function gpPlain(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, ""); }

function gpSortKey(e) {
  return gpPlain(e.t[0]).toLowerCase().replace(/^the /, "").replace(/^[^a-z0-9א-ת]+/, ""); // Hebrew letters count too
}

function gpLetter(e) {
  const c = gpSortKey(e).charAt(0).toUpperCase();
  return /[A-Zא-ת]/.test(c) ? c : "#";
}

function gpNorm(s) {
  return gpPlain(s).toLowerCase().replace(/[’']/g, "").replace(/[-‐]/g, " ");
}

function gpMatches(e) {
  if (gpCat !== "all" && e.cat !== gpCat) return false;
  if (!gpQuery) return true;
  const q = gpNorm(gpQuery).trim();
  if (e.t.concat(e.tEn || []).some(w => gpNorm(w).includes(q))) return true; // English spellings too
  if (e.he && e.he.includes(gpQuery.trim())) return true;
  // Whole words in the definition, so "rain" finds Mashiv HaRuach but "a" doesn't find everything.
  // (Hebrew: \b doesn't see Hebrew letters, and words take prefixes — a plain "contains".)
  if (/[א-ת]/.test(q)) return q.length > 1 && gpNorm(e.def).includes(q);
  return q.length > 2 && new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(gpNorm(e.def));
}

function gpSorted() {
  return [...GLOSSARY].sort((a, b) => gpSortKey(a).localeCompare(gpSortKey(b)));
}

function gpCatLabel(id) {
  const c = GL_CATEGORIES.find(x => x.id === id);
  return c ? gpT(c.label) : "";
}

/** Scroll so `el` sits just under the menu bar. The bar shrinks once the page
 *  scrolls, so check again when the scroll has settled. */
function gpScrollTo(el, smooth) {
  const below = () => {
    const bar = document.querySelector(".site-bar");
    const back = document.querySelector(".nav-back"); // "← Back to Today" stays under the bar
    return (bar ? bar.getBoundingClientRect().bottom : 0) + (back ? back.offsetHeight + 14 : 0) + 12;
  };
  const dist = el.getBoundingClientRect().top - below();
  smooth = smooth && Math.abs(dist) < 2500; // long jumps go straight there
  window.scrollTo({ top: dist + window.scrollY, behavior: smooth ? "smooth" : "instant" });
  setTimeout(() => {
    const d = el.getBoundingClientRect().top - below();
    if (Math.abs(d) > 4) window.scrollBy({ top: d, behavior: "instant" });
  }, smooth ? 650 : 200);
}

function gpJump(id, smooth) {
  const target = document.getElementById(`w-${id}`);
  if (!target) return;
  gpScrollTo(target, smooth);
  target.classList.remove("gl-flash");
  void target.offsetWidth;
  target.classList.add("gl-flash");
}

/** Show a word even if a search or category hides it, then jump to it. */
function gpGoTo(id, smooth) {
  if (!glEntry(id)) return;
  const shown = document.getElementById(`w-${id}`);
  if (!shown) {
    gpCat = "all";
    gpQuery = "";
    document.getElementById("gl-q").value = "";
    gpRender();
  }
  if (location.hash !== `#${id}`) history.replaceState(null, "", `#${encodeURIComponent(id)}`);
  requestAnimationFrame(() => gpJump(id, smooth));
}

function gpRenderCats() {
  const box = document.getElementById("gl-cats");
  box.innerHTML = "";
  const counts = {};
  GLOSSARY.forEach(e => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
  [{ id: "all", label: "All" }].concat(GL_CATEGORIES).forEach(c => {
    const b = gpEl("button", "gl-cat" + (gpCat === c.id ? " is-on" : ""));
    b.type = "button";
    b.setAttribute("aria-pressed", gpCat === c.id ? "true" : "false");
    b.appendChild(document.createTextNode(gpT(c.label)));
    b.appendChild(gpEl("span", "gl-cat-n", String(c.id === "all" ? GLOSSARY.length : counts[c.id] || 0)));
    b.addEventListener("click", () => { gpCat = c.id; gpRender(); });
    box.appendChild(b);
  });
}

function gpRenderToday() {
  const box = document.getElementById("gl-today");
  box.innerHTML = "";
  box.hidden = false;
  box.appendChild(gpEl("h2", "gl-today-title", gpT("Words in today's view")));
  const ids = glTodayIds();
  if (!ids.length) {
    const p = gpEl("p", "gl-today-empty", gpT("Open the Today page and the words it uses today will gather here.") + " ");
    const a = gpEl("a", null, gpT("Go to Today →"));
    a.href = "./";
    p.appendChild(a);
    box.appendChild(p);
    return;
  }
  const row = gpEl("div", "gl-today-chips");
  ids.forEach(id => {
    const e = glEntry(id);
    const b = gpEl("button", "gl-chip", e.t[0].charAt(0).toUpperCase() + e.t[0].slice(1));
    b.type = "button";
    b.addEventListener("click", () => gpGoTo(id, true));
    row.appendChild(b);
  });
  box.appendChild(row);
}

function gpRender() {
  gpRenderCats();
  const list = document.getElementById("gl-list");
  const az = document.getElementById("gl-az");
  list.innerHTML = "";
  az.innerHTML = "";
  const shown = gpSorted().filter(gpMatches);
  document.getElementById("gl-count").textContent = shown.length === GLOSSARY.length
    ? gpT("{n} words", { n: shown.length })
    : shown.length ? gpT("{n} of {total} words", { n: shown.length, total: GLOSSARY.length })
    : gpT("No words match — try another spelling (Shabbat, Shabbos…).");

  const letters = new Map();
  shown.forEach(e => {
    const l = gpLetter(e);
    if (!letters.has(l)) letters.set(l, []);
    letters.get(l).push(e);
  });
  letters.forEach((entries, l) => {
    const a = gpEl("a", "gl-az-link", l);
    a.href = `#letter-${l}`;
    a.addEventListener("click", (ev) => {
      ev.preventDefault();
      gpScrollTo(document.getElementById(`letter-${l}`), true);
    });
    az.appendChild(a);

    const sec = gpEl("section", "gl-letter");
    sec.id = `letter-${l}`;
    sec.appendChild(gpEl("h2", "gl-letter-title", l));
    entries.forEach(e => {
      const art = gpEl("article", "gl-entry");
      art.id = `w-${e.id}`;
      const card = glCardBody(e, {
        headTag: "h3", showAliases: true, relLinks: true, showMore: true,
        onRelated: (id) => gpGoTo(id, true)
      });
      card.querySelector(".gl-card-head").appendChild(gpEl("span", "gl-entry-cat", gpCatLabel(e.cat)));
      art.appendChild(card);
      sec.appendChild(art);
    });
    list.appendChild(sec);
  });
}

function gpFromHash(smooth) {
  const id = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (id && !id.startsWith("letter-")) gpGoTo(id, smooth);
}

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

document.addEventListener("DOMContentLoaded", () => {
  const q = document.getElementById("gl-q");
  let t = null;
  q.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { gpQuery = q.value; gpRender(); }, 120);
  });
  gpRenderToday();
  gpRender();
  gpFromHash(false);
  window.addEventListener("hashchange", () => gpFromHash(true));
});
