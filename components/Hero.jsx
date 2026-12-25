"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHATSAPP_URL } from "@/lib/site";


// Every second frame of the 24 fps video, plus the last one (scripts/export-hero-frames.sh).
const FRAME_COUNT = 143;
const PARALLEL_LOADS = 6;
// Scroll length in screen heights: the cake builds, then stays finished with the order button.
const BUILD_SCREENS = 3.5;
const HOLD_SCREENS = 0.75;
const SETS = {
  desktop: { dir: "desktop-hd", width: 1920, height: 1080 },
  mobile: { dir: "mobile-hd", width: 1440, height: 810 },
};

// Each phase of the build: its last frame (1-based; video frames 145 and 230 in the asset README),
// the headline split into lines (the last ones are set in italic), and its name in the progress list.
const PHASES = [
  { until: 73, kicker: "Berat, që nga 1972", lines: ["Bërë me dorë,"], accent: ["shtresë pas", "shtrese."], step: "Shtresat" },
  { until: 115, kicker: "Brenda", lines: ["Bajame,", "krem,"], accent: ["kakao."], step: "Bajamet" },
  { until: FRAME_COUNT, kicker: "Gati për porosi", lines: ["Tabosh."], accent: ["Si dikur."], step: "Qershitë" },
];

const frameSrc = (set, n) => `/tori-hero/${SETS[set].dir}/frame_${String(n).padStart(4, "0")}.webp`;
// How far each phase has come at this frame, 0 to 1.
const phaseProgress = frame => PHASES.map((p, i) => {
  const from = i ? PHASES[i - 1].until : 1;
  return Math.min(Math.max((frame - from) / (p.until - from), 0), 1);
});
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
        // On sharp or large screens the desktop canvas is bigger, to show the 2880px first and last frames in full.
        const boost = desktop && canvas.clientWidth * window.devicePixelRatio > SETS[set].width ? 1.5 : 1;
        canvas.width = SETS[set].width * boost;
        canvas.height = SETS[set].height * boost;
        ctx.imageSmoothingQuality = "high";

        let current = reduce ? FRAME_COUNT : 1;
        let phase = -1;
        const steps = section.querySelectorAll(".tori-hero-steps i");
        const setPhase = next => {
          phaseProgress(current).forEach((v, i) => { steps[i].style.transform = `scaleX(${v})`; });
          section.classList.toggle("is-started", current > 3);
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
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${(BUILD_SCREENS + HOLD_SCREENS) * 100}%`,
            pin: true,
            scrub: 0.3,
            // The scrub runs a little behind the scroll: never leave with an unfinished cake.
            onLeave: self => self.getTween()?.progress(1),
          },
        });
        tl.to(state, {
          frame: FRAME_COUNT,
          duration: BUILD_SCREENS,
          ease: "none",
          snap: "frame",
          onUpdate: () => {
            if (state.frame === current) return;
            current = state.frame;
            setPhase(phaseFor(current));
            draw();
          },
        });
        tl.to({}, { duration: HOLD_SCREENS });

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

      <h1 id="hero-title" className="sr-only">Pasticeri Tori: cakes, pastries and ice cream in Berat, Albania</h1>
      <div className="tori-hero-copy" lang="sq">
        {PHASES.map((p, i) => (
          <div key={p.step} className="tori-hero-phase" data-line={i}>
            <p className="tori-hero-kicker">{p.kicker}</p>
            <p className="tori-hero-line">
              {[...p.lines, ...p.accent].map((text, n) => (
                <span key={text} className="tori-hero-mask">
                  <span className={n < p.lines.length ? undefined : "is-accent"} style={{ "--n": n }}>{text} </span>
                </span>
              ))}
            </p>
            {i === PHASES.length - 1 && (
              <a className="tori-hero-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <svg className="tori-hero-wa" aria-hidden="true" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Porosit në WhatsApp
                <svg className="tori-hero-arrow" aria-hidden="true" viewBox="0 0 24 12"><path d="M0 6h22M17 1l5 5-5 5" /></svg>
              </a>
            )}
          </div>
        ))}
      </div>

      <ol className="tori-hero-steps" aria-hidden="true" lang="sq">
        {PHASES.map((p, i) => <li key={p.step} data-step={i}><span>{p.step}</span><b><i /></b></li>)}
      </ol>
      <p className="tori-hero-cue" aria-hidden="true" lang="sq">Rrëshqit<i /></p>
    </section>
  );
}
