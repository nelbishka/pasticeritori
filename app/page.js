"use client";

import { useEffect, useRef } from "react";
import GoogleReviews from "@/components/GoogleReviews";
import Hero from "@/components/Hero";
import IceCream from "@/components/IceCream";
import Sweets from "@/components/Sweets";

function Reveal({ children, className = "", delay = 0 }) {
  return <div className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }}>{children}</div>;
}

export default function Home() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = root.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 }
    );
    reveals.forEach(item => observer.observe(item));

    if (reduceMotion) reveals.forEach(item => item.classList.add("is-visible"));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <Hero />

      <main>
        <IceCream />
        <Sweets />

        <section className="reviews-section section-shell" id="reviews">
          <div className="reviews-heading">
            <Reveal className="section-index"><p>From our guests</p></Reveal>
            <Reveal delay={80}><h2>Sweet words,<br /><em>kindly shared.</em></h2></Reveal>
            <Reveal className="reviews-intro" delay={150}><p>Stories from the people who found us in Berat, stopped for one pastry, and often stayed for another.</p></Reveal>
          </div>
          <Reveal className="reviews-widget" delay={180}><GoogleReviews /></Reveal>
        </section>
      </main>
    </div>
  );
}
