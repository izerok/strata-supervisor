// UI language: English is the source language, every text on the page starts as English. For another
// language the texts are translated where they are put on the page (dom.js el/patch), in the static
// frame (index.html) and wherever a page sets text or a title directly (a MutationObserver below).
// A text with no entry in the locale stays English, so a missing translation never breaks the page.
// The choice is kept in this browser only, like the theme; without one the browser language decides.
import { ZH_CN, ZH_CN_PATTERNS } from "./locales/zh-cn.js";

const LOCALES = { "zh-CN": { dict: ZH_CN, patterns: ZH_CN_PATTERNS } };
const KEY = "language";

function initialLanguage() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || LOCALES[saved]) return saved;
  } catch (e) { /* private mode */ }
  return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh-CN" : "en";
}

export const language = initialLanguage();
const locale = LOCALES[language] || null;
const patterns = locale ? locale.patterns.map(([src, repl]) => [new RegExp(src, "s"), repl]) : [];
const cache = new Map();

/** The text in the UI language; unchanged in English or when the locale has no entry for it. */
export function tr(text) {
  if (!locale || typeof text !== "string" || !text) return text;
  const hit = cache.get(text);
  if (hit !== undefined) return hit;
  let out = text;
  const core = text.trim();
  if (core) {
    let done = locale.dict[core];
    if (done === undefined) {
      for (const [re, repl] of patterns) {
        if (re.test(core)) { done = core.replace(re, repl); break; }
      }
    }
    if (done !== undefined) out = text.replace(core, done);
  }
  cache.set(text, out);
  return out;
}

// Texts that are not the UI's own: log output, chat answers, code. Their content stays as it is.
const SKIP = "pre, code, .msg, [data-no-i18n]";
const ATTRS = ["title", "placeholder", "aria-label"];

function translateNode(node) {
  if (node.nodeType === 3) {
    if (node.parentElement && !node.parentElement.closest(SKIP)) {
      const done = tr(node.nodeValue);
      if (done !== node.nodeValue) node.nodeValue = done;
    }
    return;
  }
  if (node.nodeType !== 1 || node.closest(SKIP)) return;
  for (const name of ATTRS) {
    const value = node.getAttribute(name);
    if (value) {
      const done = tr(value);
      if (done !== value) node.setAttribute(name, done);
    }
  }
  for (const child of node.childNodes) translateNode(child);
}

/** Translate the static frame and keep later direct text/title changes translated; set the switcher up. */
export function setupLanguage() {
  document.documentElement.lang = language;
  const link = document.getElementById("language");
  if (link) {
    // The switcher names the language it switches to, in that language.
    link.querySelector(".lang-name").textContent = language === "zh-CN" ? "English" : "中文";
    link.addEventListener("click", (e) => {
      e.preventDefault();
      try { localStorage.setItem(KEY, language === "zh-CN" ? "en" : "zh-CN"); } catch (err) { /* private mode */ }
      location.reload();
    });
  }
  if (!locale) return;
  translateNode(document.body);
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") translateNode(r.target);
      else if (r.type === "attributes") translateNode(r.target);
      else for (const node of r.addedNodes) translateNode(node);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
