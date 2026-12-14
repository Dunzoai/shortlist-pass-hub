"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __slV7Init?: () => void;
  }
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
    Promise.all([load("/shorty-kit.js"), load("/new-home/sections.js")]).then(() => window.__slV7Init?.());
  }, []);
  return null;
}
