"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/lib/menu";
import { stableViewportHeight } from "@/lib/viewport";

// Sticker outline: scalloped like the gold cake board in the hero.
const SCALLOP = "M96.50 50.00A6.95 6.95 0 0 1 94.62 63.10A6.95 6.95 0 0 1 89.12 75.14A6.95 6.95 0 0 1 80.45 85.14A6.95 6.95 0 0 1 69.32 92.30A6.95 6.95 0 0 1 56.62 96.03A6.95 6.95 0 0 1 43.38 96.03A6.95 6.95 0 0 1 30.68 92.30A6.95 6.95 0 0 1 19.55 85.14A6.95 6.95 0 0 1 10.88 75.14A6.95 6.95 0 0 1 5.38 63.10A6.95 6.95 0 0 1 3.50 50.00A6.95 6.95 0 0 1 5.38 36.90A6.95 6.95 0 0 1 10.88 24.86A6.95 6.95 0 0 1 19.55 14.86A6.95 6.95 0 0 1 30.68 7.70A6.95 6.95 0 0 1 43.38 3.97A6.95 6.95 0 0 1 56.62 3.97A6.95 6.95 0 0 1 69.32 7.70A6.95 6.95 0 0 1 80.45 14.86A6.95 6.95 0 0 1 89.12 24.86A6.95 6.95 0 0 1 94.62 36.90A6.95 6.95 0 0 1 96.50 50.00Z";

const N = PRODUCTS.length;
const SCROLL_PER_PRODUCT = 0.6; // screen heights
const GAP = 28; // px between the products and the text

// Every product covers about the same area, so tall and wide ones feel equally big.
const relWidth = p => Math.sqrt(p.w / p.h);
const MAX_REL_HEIGHT = Math.max(...PRODUCTS.map(p => 1 / relWidth(p)));

// Look of a product by its distance (in steps) from the top of the arc.
const SCALE = [1, 0.55, 0.44, 0.34];
const OPACITY = [1, 0.5, 0.3, 0.05];
const at = (stops, d) => {
  const i = Math.min(Math.floor(d), stops.length - 2);
  return stops[i] + (stops[i + 1] - stops[i]) * Math.min(d - i, 1);
};

export default function Sweets() {
  const stageRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const items = [...stage.querySelectorAll(".sw-item")];
    const figures = items.map(el => el.querySelector(".sw-figure"));
    const images = items.map(el => el.querySelector("img"));
    const copies = items.map(el => el.querySelector(".sw-copy"));
    const count = stage.querySelector(".sw-count b");
    const bar = stage.querySelector(".sw-bar i");
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    // With reduced motion none of this runs: the CSS shows a plain swipe list.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const colorAt = gsap.utils.interpolate(PRODUCTS.map(p => p.bg));
      const state = { p: 0 };
      let active = -1;
      let radius = 0;
      let step = 0; // angle between two products
      let baseline = 0; // y of the top of the arc: the active product stands here

      const size = () => {
        const vw = stage.clientWidth;
        const vh = stage.clientHeight;
        const mobile = vw < 768;
        radius = vw * (mobile ? 1.4 : 0.9);
        step = (mobile ? 18.5 : 14) * (Math.PI / 180);

        const top = mobile ? 88 : 92; // clear of the fixed header
        const bottom = mobile ? 76 : 72; // progress indicator
        const drop = radius * (1 - Math.cos(step)); // neighbours hang this much lower
        const copyHeight = Math.max(...copies.map(el => el.offsetHeight));
        const room = vh - top - bottom - drop - GAP - copyHeight;
        const unit = Math.min(vw * (mobile ? 0.55 : 0.27), room / MAX_REL_HEIGHT);
        const spare = room - unit * MAX_REL_HEIGHT;
        baseline = top + unit * MAX_REL_HEIGHT + spare * 0.45;
        stage.style.setProperty("--unit", `${unit}px`);
        stage.style.setProperty("--copy-top", `${baseline + drop + GAP}px`);
      };

      const render = () => {
        const cx = stage.clientWidth / 2;
        const reach = state.p > 0 ? 4 : 2; // images to load ahead; the first 3 load up front
        figures.forEach((el, i) => {
          const offset = i - state.p;
          const d = Math.abs(offset);
          if (d <= reach && images[i].loading === "lazy") images[i].loading = "eager";
          if (d >= 3.2) { el.style.visibility = "hidden"; return; }
          const angle = offset * step;
          const x = cx + radius * Math.sin(angle);
          const y = baseline + radius * (1 - Math.cos(angle));
          el.style.visibility = "visible";
          el.style.opacity = at(OPACITY, d);
          el.style.zIndex = 10 - Math.round(d);
          // Only the position follows the circle, so products stay upright.
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%) scale(${at(SCALE, d)})`;
        });
        stage.style.backgroundColor = colorAt(state.p / (N - 1));
        bar.style.transform = `scaleX(${(state.p + 1) / N})`;

        const next = Math.round(state.p);
        if (next !== active) {
          items[active]?.classList.remove("is-active");
          items[next].classList.add("is-active");
          count.textContent = next + 1;
          active = next;
        }
      };

      const layout = () => { size(); render(); };
      layout();
      ScrollTrigger.addEventListener("refreshInit", layout);
      let alive = true;
      document.fonts?.ready.then(() => alive && layout());

      // The page's CSS smooth scrolling would fight the snap animation.
      const smoothOff = () => { root.style.scrollBehavior = "auto"; };
      const smoothOn = () => { root.style.scrollBehavior = ""; };

      gsap.to(state, {
        p: N - 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${(N - 1) * stableViewportHeight() * SCROLL_PER_PRODUCT}`,
          pin: true,
          scrub: 0.3,
          snap: {
            snapTo: 1 / (N - 1),
            inertia: false, // a fast flick stops at the next product, it does not skip ahead
            duration: { min: 0.2, max: 0.5 },
            delay: 0.08,
            ease: "power2.out",
            onStart: smoothOff,
            onComplete: smoothOn,
            onInterrupt: smoothOn,
          },
        },
      });

      return () => {
        alive = false;
        ScrollTrigger.removeEventListener("refreshInit", layout);
        smoothOn();
        stage.removeAttribute("style");
        figures.forEach(el => ["visibility", "opacity", "z-index", "transform"].forEach(prop => el.style.removeProperty(prop)));
        items.forEach(el => el.classList.remove("is-active"));
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={stageRef} className="sw-stage" id="embelsira" lang="sq" aria-labelledby="sw-title">
      <h2 id="sw-title" className="sr-only">Ëmbëlsirat e Pasticeri Tori</h2>
      <ul className="sw-list">
        {PRODUCTS.map((p, i) => (
          <li key={p.file} className="sw-item">
            <div className="sw-figure" style={{ "--rel": relWidth(p).toFixed(3) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/sweets/${p.file}.webp`}
                alt={`${p.name} at Pasticeri Tori, Berat: ${p.en}`}
                lang="en"
                width={p.w}
                height={p.h}
                loading={i < 3 ? "eager" : "lazy"}
                fetchPriority="low"
                decoding="async"
              />
              {p.badge && (
                <p className="sw-badge">
                  <svg aria-hidden="true" viewBox="0 0 100 100"><path d={SCALLOP} /><circle cx="50" cy="50" r="41.5" /></svg>
                  <span>{p.badge}</span>
                </p>
              )}
            </div>
            <div className="sw-copy">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              {p.price && <p className="sw-price">{p.price}</p>}
            </div>
          </li>
        ))}
      </ul>
      <div className="sw-progress" aria-hidden="true">
        <p className="sw-count"><b>1</b> / {N}</p>
        <span className="sw-bar"><i /></span>
      </div>
    </section>
  );
}
