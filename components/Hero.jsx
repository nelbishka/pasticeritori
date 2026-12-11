"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// TODO: replace with the shop's real WhatsApp number (international format, digits only).
const WHATSAPP_URL = "https://wa.me/355000000000";

const FRAME_COUNT = 284;
const PARALLEL_LOADS = 6;
const SETS = {
  desktop: { width: 1280, height: 720 },
  mobile: { width: 960, height: 540 },
};

// Last frame (1-based) of each headline, from the frame map in the asset README.
const PHASES = [
  { until: 145, text: "Bërë me dorë, shtresë pas shtrese." },
  { until: 230, text: "Bajame, krem, kakao." },
  { until: FRAME_COUNT, text: "Tabosh. Si në Berat." },
];

const frameSrc = (set, n) => `/tori-hero/${set}/frame_${String(n).padStart(4, "0")}.webp`;
const phaseFor = frame => PHASES.findIndex(p => frame <= p.until);

// Loads the first and last frames first, then the rest in order, a few at a time.
function loadFrames(set, onLoad) {
  const images = new Array(FRAME_COUNT + 1);
  const rest = Array.from({ length: FRAME_COUNT - 2 }, (_, i) => i + 2);
  let cancelled = false;

  const load = n => new Promise(resolve => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (!cancelled) { images[n] = img; onLoad(n); }
      resolve();
    };
    img.onerror = resolve;
    img.src = frameSrc(set, n);
  });

  const worker = async () => {
    while (!cancelled && rest.length) await load(rest.shift());
  };

  Promise.all([load(1), load(FRAME_COUNT)]).then(() => {
    for (let i = 0; i < PARALLEL_LOADS; i++) worker();
  });

  return { images, cancel: () => { cancelled = true; } };
}

export default function Hero() {
  const sectionRef = useRef(null);
  const desktopCanvasRef = useRef(null);
  const mobileCanvasRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const mm = gsap.matchMedia();

    mm.add(
      // The callback only runs when a condition matches, so mobile needs its own query.
      { desktop: "(min-width: 768px)", mobile: "(max-width: 767px)", reduce: "(prefers-reduced-motion: reduce)" },
      context => {
        const { desktop, reduce } = context.conditions;
        const set = desktop ? "desktop" : "mobile";
        const canvas = desktop ? desktopCanvasRef.current : mobileCanvasRef.current;
        const ctx = canvas.getContext("2d");
        canvas.width = SETS[set].width;
        canvas.height = SETS[set].height;

        let current = reduce ? FRAME_COUNT : 1;
        let phase = -1;
        const setPhase = next => {
          if (next === phase) return;
          phase = next;
          section.dataset.phase = String(next);
        };

        // Draw the requested frame, or the nearest one that has loaded so far.
        const draw = () => {
          const { images } = loader;
          let img = images[current];
          for (let d = 1; !img && d < FRAME_COUNT; d++) img = images[current - d] || images[current + d];
          if (img) ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };

        const loader = reduce
          ? (() => {
              const images = [];
              const img = new Image();
              img.onload = () => { images[FRAME_COUNT] = img; draw(); };
              img.src = frameSrc(set, FRAME_COUNT);
              return { images, cancel() {} };
            })()
          : loadFrames(set, n => {
              // Redraw if this frame is closer to the one we want than what is on screen.
              if (Math.abs(n - current) <= 2 || !loader.images[current]) draw();
            });

        setPhase(phaseFor(current));
        if (reduce) return () => loader.cancel();

        const state = { frame: 1 };
        gsap.to(state, {
          frame: FRAME_COUNT,
          ease: "none",
          snap: "frame",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=350%",
            pin: true,
            scrub: 0.3,
          },
          onUpdate: () => {
            if (state.frame === current) return;
            current = state.frame;
            setPhase(phaseFor(current));
            draw();
          },
        });

        return () => loader.cancel();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="tori-hero" data-phase="0" aria-labelledby="hero-title">
      <canvas ref={desktopCanvasRef} className="tori-hero-canvas" aria-hidden="true" />
      <div className="tori-hero-mobile" aria-hidden="true">
        <canvas ref={mobileCanvasRef} className="tori-hero-mobile-canvas" />
      </div>

      <div className="tori-hero-copy">
        <h1 id="hero-title" className="sr-only">Pasticeri Tori: handmade cakes and sweets in Berat</h1>
        <p className="tori-hero-kicker">Pasticeri Tori · Berat</p>
        <div className="tori-hero-lines" lang="sq">
          {PHASES.map((p, i) => (
            <p key={p.text} className="tori-hero-line" data-line={i}>{p.text}</p>
          ))}
        </div>
        <a className="tori-hero-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z" /></svg>
          Porosit në WhatsApp
        </a>
      </div>
    </section>
  );
}
