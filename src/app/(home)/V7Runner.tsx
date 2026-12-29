"use client";

import { useEffect } from "react";
import { ES } from "./es";

declare global {
  interface Window {
    __slV7Init?: () => void;
    __slV7T?: (s: string) => string;
  }
}

// ---- English / Spanish toggle ----
// The page is served in English. Spanish swaps every line found in ES (es.ts) in place, and swaps back the same way,
// so nothing reloads and the animations keep running. Lines the scripts write later (the lens copy of the ChatGPT
// headline, "Sent to 212", "person/people") are caught by a MutationObserver; the hero's rotating line asks
// window.__slV7T. The choice is kept in localStorage; ?lang=es or ?lang=en in the URL overrides it.
type Lang = "en" | "es";
const LANG_KEY = "sl-new-lang";
const TO_EN: Record<string, string> = Object.fromEntries(Object.entries(ES).map(([en, es]) => [es, en]));
const ATTRS = ["placeholder", "aria-label", "title"];
let lang: Lang = "en";

function swap(value: string): string | null {
  const core = value.replace(/\s+/g, " ").trim();
  if (!core) return null;
  const to = (lang === "es" ? ES : TO_EN)[core];
  if (to === undefined) return null;
  return value.match(/^\s*/)![0] + to + value.match(/\s*$/)![0];
}

function translate(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    const next = swap(root.nodeValue || "");
    if (next !== null && next !== root.nodeValue) root.nodeValue = next;
    return;
  }
  if (!(root instanceof Element)) return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const tag = n.parentNode?.nodeName;
    if (tag !== "SCRIPT" && tag !== "STYLE") translate(n);
  }
  for (const el of [root, ...root.querySelectorAll("*")])
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      const next = v && swap(v);
      if (next) el.setAttribute(a, next);
    }
}

function setLang(host: HTMLElement, next: Lang) {
  lang = next;
  host.dataset.lang = next;
  document.documentElement.lang = next;
  document.title = swap(document.title) ?? document.title;
  translate(host);
  window.setShortyVideoLang?.(next); // the launch video swaps to that language's file (same shape, same second) and its sound label
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {}
}

function startLang(host: HTMLElement) {
  window.__slV7T = (s) => (lang === "es" ? (ES[s] ?? s) : s);
  new MutationObserver((muts) => {
    if (lang === "en") return; // the page is written in English: only Spanish needs catching up
    for (const m of muts) {
      if (m.type === "characterData") translate(m.target);
      else m.addedNodes.forEach(translate);
    }
  }).observe(host, { subtree: true, childList: true, characterData: true });
  host.querySelector(".v7lang")?.addEventListener("click", () => setLang(host, lang === "es" ? "en" : "es"));
  let saved: string | null = new URLSearchParams(location.search).get("lang");
  if (saved !== "es" && saved !== "en") {
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {}
  }
  if (saved === "es") setLang(host, "es");
}

// Loads the Shorty kit and the sections' scripts (both plain files in /public, as in the handoff), then runs the scripts once
// per page render. A fresh #v7 (navigating back to the page) runs them again; React's dev double-effect does not.
const started = new WeakSet<Element>();

function load(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-v7-src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded) resolve();
      else existing.addEventListener("load", () => resolve());
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.dataset.v7Src = src;
    s.onload = () => {
      s.dataset.loaded = "1";
      resolve();
    };
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

export function V7Runner() {
  useEffect(() => {
    const host = document.getElementById("v7");
    if (!host || started.has(host)) return;
    started.add(host);
    startLang(host);
    Promise.all([load("/shorty-kit.js"), load("/new-home/sections.js")]).then(() => window.__slV7Init?.());
  }, []);
  return null;
}
