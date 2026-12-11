"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Edit flavours here. Containers alternate cup / cone in this order.
// ar = scoop image height / width (from the image file).
const FLAVORS = [
  { id: "vanilla", name: "Vanilje", text: "Klasikja. E butë, me kokrra vaniljeje.", bg: "#f6efe0", ar: 482 / 520 },
  { id: "chocolate", name: "Çokollatë", text: "Kakao e pasur, kremoze deri në fund.", bg: "#efdfd2", ar: 501 / 520 },
  { id: "almond", name: "Bajame", text: "Bajame të thekura dhe një fije karamel.", bg: "#f4e9d7", ar: 515 / 520 },
  { id: "yogurt", name: "Kos", text: "I freskët, me mjaltë sipër.", bg: "#eef1ec", ar: 476 / 520 },
  { id: "forest-fruits", name: "Fruta pylli", text: "Manaferra dhe salcë frutash pylli.", bg: "#f5dde7", ar: 548 / 520 },
  { id: "dubai-chocolate", name: "Çokollatë Dubai", text: "Çokollatë, fëstëk dhe kadaif krokant.", bg: "#ebe2d3", ar: 484 / 520 },
  { id: "pistachio", name: "Fëstëk", text: "Fëstëk i vërtetë, me copëza.", bg: "#e7edd4", ar: 508 / 520 },
  { id: "lotus-biscuit", name: "Biskotë Lotus", text: "Karamel biskote dhe thërrime Lotus.", bg: "#f3e3cc", ar: 498 / 520 },
  { id: "tiramisu", name: "Tiramisu", text: "Maskarpone, kafe dhe kakao.", bg: "#f0e6d6", ar: 487 / 520 },
  { id: "ferrero-rocher", name: "Ferrero Rocher", text: "Lajthi, çokollatë dhe vafer.", bg: "#ecdcc9", ar: 519 / 520 },
];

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
      const vh = window.innerHeight;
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
      else gsap.set(scoops, { y: () => -window.innerHeight, rotation: -12, transformOrigin: "50% 100%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${N * window.innerHeight * SCROLL_PER_FLAVOR}`,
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

    const onResize = () => { size(); ScrollTrigger.refresh(); };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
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
              <img className="ic-scoop" src={`/icecream/${f.id}.webp`} alt={`Akullore ${f.name}`} loading="lazy" />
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
