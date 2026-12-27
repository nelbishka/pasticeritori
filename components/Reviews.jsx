"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RATING, REVIEWS, REVIEWS_URL, WRITE_REVIEW_URL } from "@/lib/reviews";
import { stableViewportHeight } from "@/lib/viewport";

const N = REVIEWS.length;
const SCROLL_PER_REVIEW = 0.6; // screen heights
const MAX_REL_HEIGHT = 1.1; // tallest picture, in units of --unit

const relWidth = p => (p ? Math.sqrt(p.w / p.h) : 1);

// Look of a picture by its distance (in steps) from the active one.
const SCALE = [1, 0.5, 0.36];
const OPACITY = [1, 0.4, 0];
const at = (stops, d) => {
  const i = Math.min(Math.floor(d), stops.length - 2);
  return stops[i] + (stops[i + 1] - stops[i]) * Math.min(d - i, 1);
};

export default function Reviews() {
  const stageRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const items = [...stage.querySelectorAll(".rv-item")];
    const figures = items.map(el => el.querySelector(".rv-figure"));
    const copies = items.map(el => el.querySelector(".rv-copy"));
    const foot = stage.querySelector(".rv-foot");
    const bar = stage.querySelector(".sw-bar i");
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    // With reduced motion none of this runs: the CSS shows a plain list.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const colorAt = gsap.utils.interpolate(REVIEWS.map(r => r.bg));
      const state = { p: 0 };
      let active = -1;
      let mobile = false;
      let radius = 0;
      let step = 0;
      let cx = 0;
      let cy = 0;

      const size = () => {
        const vw = stage.clientWidth;
        const vh = stage.clientHeight;
        mobile = vw < 768;
        let unit;
        if (mobile) {
          // The arc of the sweets section, with the words below it.
          radius = vw * 1.4;
          step = 20 * (Math.PI / 180);
          const top = 124; // clear of the header and the title
          const copyHeight = Math.max(...copies.map(el => el.offsetHeight));
          const room = vh - top - foot.offsetHeight - copyHeight - 52;
          unit = Math.max(90, Math.min(vw * 0.55, room / MAX_REL_HEIGHT));
          const height = unit * MAX_REL_HEIGHT;
          const spare = Math.max(0, room - height);
          cx = vw / 2;
          cy = top + spare * 0.4 + height / 2;
          stage.style.setProperty("--copy-top", `${cy + height / 2 + 28}px`);
        } else {
          // The same arc turned on its side: sweets roll past on the left.
          radius = vh * 1.1;
          step = 25 * (Math.PI / 180);
          unit = Math.min(vw * 0.27, vh * 0.44);
          cx = vw * 0.27;
          cy = vh * 0.5 + 20;
          stage.style.removeProperty("--copy-top");
        }
        stage.style.setProperty("--unit", `${unit}px`);
      };

      const render = () => {
        figures.forEach((el, i) => {
          const offset = i - state.p;
          const d = Math.abs(offset);
          if (d >= 2) { el.style.visibility = "hidden"; return; }
          const along = radius * Math.sin(offset * step);
          const away = radius * (1 - Math.cos(offset * step));
          const x = mobile ? cx + along : cx - away;
          const y = mobile ? cy + away : cy + along;
          el.style.visibility = "visible";
          el.style.opacity = at(OPACITY, d);
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${at(SCALE, d)})`;
        });
        stage.style.backgroundColor = colorAt(state.p / (N - 1));
        bar.style.transform = `scaleX(${(state.p + 1) / N})`;

        const next = Math.round(state.p);
        if (next !== active) {
          items[active]?.classList.remove("is-active");
          items[next].classList.add("is-active");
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
          end: () => `+=${(N - 1) * stableViewportHeight() * SCROLL_PER_REVIEW}`,
          pin: true,
          scrub: 0.3,
          snap: {
            snapTo: 1 / (N - 1),
            inertia: false,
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
        figures.forEach(el => ["visibility", "opacity", "transform"].forEach(prop => el.style.removeProperty(prop)));
        items.forEach(el => el.classList.remove("is-active"));
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={stageRef} className="rv-stage" id="reviews" aria-labelledby="rv-title">
      <h2 id="rv-title" className="rv-title">What our guests say</h2>
      <ul className="rv-list">
        {REVIEWS.map(r => (
          <li key={r.name} className="rv-item">
            <div className="rv-figure" style={{ "--rel": relWidth(r.product).toFixed(3) }}>
              {/* eslint-disable @next/next/no-img-element */}
              {r.product ? (
                <img src={`/sweets/${r.product.file}.webp`} alt="" width={r.product.w} height={r.product.h} loading="lazy" decoding="async" />
              ) : (
                <div className="ic-slot is-cup" style={{ "--ar": r.flavor.ar }}>
                  <img className="ic-back" src="/icecream/cup.webp" alt="" loading="lazy" />
                  <img className="ic-scoop" src={`/icecream/${r.flavor.id}.webp`} alt="" loading="lazy" />
                  <img className="ic-front" src="/icecream/cup.webp" alt="" loading="lazy" />
                </div>
              )}
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <figure className="rv-copy">
              <blockquote lang={r.lang}><p>“{r.quote}”</p></blockquote>
              {r.translation && <p className="rv-translation">{r.translation}</p>}
              <figcaption>
                <b>{r.name}</b>
                {r.product ? <span lang="sq">{r.product.name}</span> : <span>{r.flavor.en} ice cream</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="rv-foot">
        <span className="sw-bar" aria-hidden="true"><i /></span>
        <p><b>{RATING.value}</b> on Google, {RATING.count}</p>
        <p className="rv-links">
          <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">Read them all</a>
          <a href={WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Write a review</a>
        </p>
      </div>
    </section>
  );
}
