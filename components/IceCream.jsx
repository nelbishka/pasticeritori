"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVORS } from "@/lib/menu";
import { stableViewportHeight } from "@/lib/viewport";

const N = FLAVORS.length;
// Tallest stack (cone + scoop) is about 1.5 slot widths; see the sizes in globals.css.
const STACK_HEIGHT = 1.5;
const SCROLL_PER_FLAVOR = 0.7; // screen heights

export default function IceCream() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const track = trackRef.current;
    const copy = copyRef.current;
    const scoops = track.querySelectorAll(".ic-scoop");
    const labels = copy.children;
    const dots = stage.querySelectorAll(".ic-dots i");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let sw = 0;
    const size = () => {
      const vw = window.innerWidth;
      const vh = stableViewportHeight();
      const copyBottom = copy.offsetTop + copy.offsetHeight;
      const trackBottom = vh * 0.12;
      const room = vh - copyBottom - trackBottom - 24;
      sw = Math.min(vw < 768 ? vw * 0.7 : vw * 0.3, room / STACK_HEIGHT, 420);
      stage.style.setProperty("--sw", `${sw}px`);
      stage.style.setProperty("--window-top", `${copyBottom + 12}px`);
    };
    const offX = i => window.innerWidth / 2 - sw / 2 - i * sw;
    size();

    const ctx = gsap.context(() => {
      gsap.set(track, { x: () => offX(0) });
      gsap.set(labels[0], { opacity: 1, y: 0 });
      gsap.set(stage, { backgroundColor: FLAVORS[0].bg });
      if (reduce) gsap.set(scoops, { y: 0, rotation: 0 });
      else gsap.set(scoops, { y: () => -stableViewportHeight(), rotation: -12, transformOrigin: "50% 100%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${N * stableViewportHeight() * SCROLL_PER_FLAVOR}`,
          pin: true,
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });

      FLAVORS.forEach((f, i) => {
        const at = i * 2;
        if (!reduce) {
          // Falls from above, sinks into the container, small squash instead of a bounce.
          tl.to(scoops[i], { y: 0, rotation: 0, ease: "power2.in", duration: 0.75 }, at)
            .to(scoops[i], { scaleY: 0.92, scaleX: 1.03, ease: "power1.out", duration: 0.12 }, at + 0.75)
            .to(scoops[i], { scaleY: 1, scaleX: 1, ease: "power1.inOut", duration: 0.18 }, at + 0.87);
        }
        tl.to(stage, { backgroundColor: f.bg, duration: 0.6 }, at);
        tl.to(dots[i], { opacity: 0.9, duration: 0.3 }, at + 0.6);
        if (i < N - 1) {
          tl.to(track, { x: () => offX(i + 1), ease: "power2.inOut", duration: 0.9 }, at + 1.1);
          tl.to(labels[i], { opacity: 0, y: -16, duration: 0.4 }, at + 1.15);
          tl.fromTo(labels[i + 1], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, at + 1.6);
        }
      });
      tl.to({}, { duration: 0.6 });
    }, stage);

    // ScrollTrigger refreshes on real resizes and skips the mobile address bar. Do not call
    // refresh() on every resize: it rewinds the page to the top and back, which shows as a jump.
    ScrollTrigger.addEventListener("refreshInit", size);
    return () => {
      ScrollTrigger.removeEventListener("refreshInit", size);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={stageRef} className="ic-stage" id="akullore" lang="sq" aria-labelledby="ic-title">
      <h2 id="ic-title" className="sr-only">Akullore në Pasticeri Tori</h2>
      <div ref={copyRef} className="ic-copy">
        {FLAVORS.map((f, i) => (
          <div key={f.id} className="ic-label">
            <p className="ic-count">Akullore · {String(i + 1).padStart(2, "0")} / {N}</p>
            <h3>{f.name}</h3>
            <p className="ic-text">{f.text}</p>
          </div>
        ))}
      </div>

      {/* Clipped below the text, so falling scoops never cross it. */}
      <div className="ic-window">
      <div ref={trackRef} className="ic-track">
        {FLAVORS.map((f, i) => {
          const kind = i % 2 === 0 ? "cup" : "cone";
          return (
            <div key={f.id} className={`ic-slot is-${kind}`} style={{ "--ar": f.ar }}>
              {/* eslint-disable @next/next/no-img-element */}
              <img className="ic-back" src={`/icecream/${kind}.webp`} alt="" />
              <img className="ic-scoop" src={`/icecream/${f.id}.webp`} alt={`${f.en} ice cream at Pasticeri Tori, Berat`} lang="en" loading="lazy" />
              <img className="ic-front" src={`/icecream/${kind}.webp`} alt="" />
              {/* eslint-enable @next/next/no-img-element */}
            </div>
          );
        })}
      </div>
      </div>

      <div className="ic-dots" aria-hidden="true">{FLAVORS.map(f => <i key={f.id} />)}</div>
    </section>
  );
}
