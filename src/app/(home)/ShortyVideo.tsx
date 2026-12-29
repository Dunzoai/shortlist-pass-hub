"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// The Shorty launch video, ported from the drop-in package (shorty-video.html) with the same behavior:
// - one rounded box, 16:9 above 767px and 4:5 at 767px and below; the file swaps to match and keeps its second;
// - corners come from CSS (border-radius + overflow:hidden), the files stay plain rectangles;
// - autoplays muted, looping, playsinline, with the seafoam "Sound on" pill bottom-right;
// - plays only while on screen; no autoplay with reduced motion (the poster shows, play still works).
// The box itself (<div class="shorty-video" id="shortyVideo">) is in the page markup, so its space is held from the
// first paint; this component fills it once the page is running. The box CSS lives in page.tsx (SHORTY_VIDEO_CSS).

declare global {
  interface Window {
    setShortyVideoLang?: (l: string) => void;
  }
}

type Lang = "en" | "es";
type Files = { wide: string; tall: string; wideposter: string; tallposter: string };

// English and Spanish versions. Each language has its own song (Spanish: "Contrata a Shorty", reggaeton).
const BASE = "/videos/";
const FILES: Record<Lang, Files | null> = {
  en: {
    wide: BASE + "shorty-wide.mp4",
    tall: BASE + "shorty-tall.mp4",
    wideposter: BASE + "shorty-wide-poster.jpg",
    tallposter: BASE + "shorty-tall-poster.jpg",
  },
  es: {
    wide: BASE + "shorty-wide-es.mp4",
    tall: BASE + "shorty-tall-es.mp4",
    wideposter: BASE + "shorty-wide-es-poster.jpg",
    tallposter: BASE + "shorty-tall-es-poster.jpg",
  },
};
const LABELS: Record<Lang, { on: string; off: string }> = {
  en: { on: "Sound on", off: "Sound off" },
  es: { on: "Activar sonido", off: "Silenciar" },
};
// Added after the package: a play/pause button (bottom-left) and a seek bar along the bottom to rewind or skip ahead.
const CONTROLS: Record<Lang, { play: string; pause: string; seek: string }> = {
  en: { play: "Play video", pause: "Pause video", seek: "Video position" },
  es: { play: "Reproducir video", pause: "Pausar video", seek: "Posición del video" },
};

// The box is in the server-rendered markup; there is none on the server pass, so nothing renders until the browser has it.
const noSubscribe = () => () => {};
const getBox = () => document.getElementById("shortyVideo");
// The sound label follows <html lang>, which the page's EN | ES toggle sets before it calls setShortyVideoLang.
function subscribeLang(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => mo.disconnect();
}
const htmlLang = (): Lang => ((document.documentElement.lang || "en").slice(0, 2) === "es" ? "es" : "en");

export function ShortyVideo() {
  const box = useSyncExternalStore(noSubscribe, getBox, () => null);
  const lang = useSyncExternalStore(subscribeLang, htmlLang, (): Lang => "en");
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  // Set when the visitor pauses it themselves: scrolling back or switching language then leaves it paused.
  const userPaused = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!box || !v) return;
    v.muted = true;
    const phone = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current: Lang = htmlLang();
    let visible = false;
    let pending: (() => void) | null = null;

    const pick = () => {
      const f = FILES[current] || FILES.en!;
      const tall = phone.matches;
      return { src: tall ? f.tall : f.wide, poster: tall ? f.tallposter : f.wideposter };
    };
    const load = (keepTime: boolean) => {
      const p = pick();
      if (v.getAttribute("src") === p.src) return;
      const t = keepTime ? v.currentTime : 0;
      const wasPlaying = !v.paused;
      if (pending) v.removeEventListener("loadedmetadata", pending);
      pending = () => {
        if (pending) v.removeEventListener("loadedmetadata", pending);
        pending = null;
        if (t) {
          try {
            v.currentTime = t;
          } catch {}
        }
        if ((wasPlaying || (visible && !userPaused.current)) && !reduce) v.play().catch(() => {});
      };
      v.addEventListener("loadedmetadata", pending);
      v.poster = p.poster;
      v.src = p.src;
    };

    const onPhone = () => load(true);
    phone.addEventListener("change", onPhone);

    // Only play while it's on screen (saves data and battery).
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            visible = e.isIntersecting;
            if (visible && !reduce && !userPaused.current) v.play().catch(() => {});
            else v.pause();
          }),
        { threshold: 0.35 },
      );
      io.observe(box);
    } else visible = true;

    // The page's EN | ES toggle calls this (V7Runner.tsx): setShortyVideoLang('es') or ('en').
    window.setShortyVideoLang = (l) => {
      current = l === "es" ? "es" : "en";
      load(true);
    };

    // Keep the play/pause icon and the seek bar in step with the video.
    let raf = 0;
    const paint = () => {
      const bar = seekRef.current;
      if (bar && v.duration) {
        const f = v.currentTime / v.duration;
        bar.value = String(Math.round(f * 1000));
        bar.style.setProperty("--p", (f * 100).toFixed(2) + "%");
      }
    };
    const tick = () => {
      paint();
      raf = v.paused ? 0 : requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      paint();
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("seeked", paint);
    v.addEventListener("loadedmetadata", paint);

    load(false);
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("seeked", paint);
      v.removeEventListener("loadedmetadata", paint);
      phone.removeEventListener("change", onPhone);
      io?.disconnect();
      if (pending) v.removeEventListener("loadedmetadata", pending);
      v.pause();
      delete window.setShortyVideoLang;
    };
  }, [box]);

  if (!box) return null;
  const label = muted ? LABELS[lang].on : LABELS[lang].off;
  const c = CONTROLS[lang];
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };
  return createPortal(
    <>
      <video ref={videoRef} muted loop playsInline preload="metadata" onClick={togglePlay} />
      <button className="sv-play" type="button" aria-label={playing ? c.pause : c.play} onClick={togglePlay}>
        {playing ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1.2" />
            <rect x="14" y="5" width="4" height="14" rx="1.2" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
          </svg>
        )}
      </button>
      <input
        ref={seekRef}
        className="sv-seek"
        type="range"
        min={0}
        max={1000}
        step={1}
        defaultValue={0}
        aria-label={c.seek}
        onInput={(e) => {
          const v = videoRef.current;
          if (!v || !v.duration) return;
          const f = Number(e.currentTarget.value) / 1000;
          v.currentTime = f * v.duration;
          e.currentTarget.style.setProperty("--p", (f * 100).toFixed(2) + "%");
        }}
      />
      <button
        className="sv-sound"
        type="button"
        aria-label={label}
        onClick={() => {
          const v = videoRef.current;
          if (!v) return;
          v.muted = !v.muted;
          if (v.paused) {
            userPaused.current = false;
            v.play().catch(() => {});
          }
          setMuted(v.muted);
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          <path className="sv-wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" style={{ display: muted ? "none" : "" }} />
          <path className="sv-x" d="M16 9.5l5 5M21 9.5l-5 5" style={{ display: muted ? "" : "none" }} />
        </svg>
        <span className="sv-label">{label}</span>
      </button>
    </>,
    box,
  );
}
