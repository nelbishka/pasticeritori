"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import GoogleReviews from "@/components/GoogleReviews";

const pastries = [
  { name: "Bakllava", detail: "Walnut, filo, house syrup", image: "/bakllava.webp", className: "product-wide" },
  { name: "Kasatë Speciale", detail: "A Tori house signature", image: "/kasatspeciale.webp" },
  { name: "Rafaello Ball", detail: "Coconut, cream, almond", image: "/rafaelloball.webp" },
  { name: "Zup", detail: "The Albanian classic", image: "/zup.webp", className: "product-tall" },
  { name: "Cherry Cake", detail: "Dark cherry, soft sponge", image: "/cherrycake.webp" },
  { name: "Momblan", detail: "Chocolate, cream, nostalgia", image: "/momblan.webp" },
  { name: "Ice Cream", detail: "Cool, creamy, made for Berat", image: "/icecream.webp" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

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

    if (reduceMotion) {
      reveals.forEach(item => item.classList.add("is-visible"));
      return () => observer.disconnect();
    }

    let frame;
    const updateScroll = () => {
      frame = undefined;
      root.style.setProperty("--scroll", window.scrollY.toString());
      const hero = root.querySelector(".hero-visual");
      if (hero && window.scrollY < window.innerHeight * 1.2) {
        hero.style.transform = `translate3d(0, ${window.scrollY * 0.16}px, 0) scale(1.04)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-visual">
          <Image src="/tori-banner.webp" alt="Pasticeri Tori storefront glowing in Berat at night" fill priority sizes="100vw" />
        </div>
        <div className="hero-shade" />
        <div className="hero-grid">
          <p className="eyebrow hero-kicker">Berat, Albania · Traditional sweets since 1998</p>
          <div className="hero-copy">
            <p className="hero-pretitle">Pastry and ice cream in Berat</p>
            <h1 id="hero-title">Made in<br /><em>Berat.</em></h1>
            <p className="hero-intro">A pastry shop for traditional Albanian sweets, handmade bakllava, fresh cakes and ice cream in the old neighbourhood of Berat.</p>
          </div>
          <a className="text-link hero-link" href="#selection">Discover our selection <ArrowIcon /></a>
          <div className="scroll-cue" aria-hidden="true"><span>Scroll to taste</span><i /></div>
        </div>
      </section>

      <main>
        <section className="manifesto section-shell" id="story">
          <Reveal className="section-index"><span>01</span><p>Our philosophy</p></Reveal>
          <Reveal className="manifesto-copy" delay={80}>
            <p className="display-copy">Some recipes belong to a place. Ours belong to <em>Berat.</em></p>
          </Reveal>
          <Reveal className="manifesto-body" delay={160}>
            <p>At Tori, familiar flavours meet patient hands. We make every tray and every slice in small batches, using the recipes we grew up with.</p>
            <a href="#visit" className="text-link dark-link">Find our shop <ArrowIcon /></a>
          </Reveal>
          <div className="seal" aria-hidden="true"><span>Handmade</span><strong>T</strong><span>Every day</span></div>
        </section>

        <section className="selection" id="selection">
          <div className="selection-head section-shell">
            <Reveal className="section-index light"><span>02</span><p>From the counter</p></Reveal>
            <Reveal delay={80}><h2>Today’s<br /><em>temptations</em></h2></Reveal>
            <Reveal className="selection-note" delay={150}><p>Discover bakllava, Albanian sweets, cakes and ice cream. Our counter changes with the season and what looks irresistible that morning.</p></Reveal>
          </div>
          <div className="product-grid section-shell">
            {pastries.map((item, index) => (
              <Reveal key={item.name} className={`product-card ${item.className || ""}`} delay={(index % 3) * 80}>
                <figure>
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 100vw, 40vw" />
                  <figcaption><span>{String(index + 1).padStart(2, "0")}</span></figcaption>
                </figure>
                <div className="product-meta"><h3>{item.name}</h3><p>{item.detail}</p></div>
              </Reveal>
            ))}
          </div>
          <div className="marquee" aria-hidden="true"><div>BAKLLAVA · KASATË · ZUP · AKULLORE · MOMBLAN · BAKLLAVA · KASATË · ZUP · AKULLORE · MOMBLAN ·</div></div>
        </section>

        <section className="craft section-shell">
          <Reveal className="craft-image">
            <Image src="/bakllava.webp" alt="Fresh trays of handmade bakllava at Pasticeri Tori" fill sizes="(max-width: 800px) 100vw, 50vw" />
          </Reveal>
          <div className="craft-content">
            <Reveal className="section-index"><span>03</span><p>The craft</p></Reveal>
            <Reveal delay={80}><h2>Layer by layer.<br /><em>Day by day.</em></h2></Reveal>
            <Reveal className="craft-copy" delay={150}>
              <p>There are no shortcuts to the crisp, delicate layers of good bakllava. At our Berat pastry shop, every tray takes time, touch, and the confidence to know exactly when it is ready.</p>
              <dl>
                <div><dt>01</dt><dd>Prepared fresh</dd></div>
                <div><dt>02</dt><dd>Finished by hand</dd></div>
                <div><dt>03</dt><dd>Shared with joy</dd></div>
              </dl>
            </Reveal>
          </div>
        </section>

        <section className="quote-section">
          <Reveal>
            <p className="quote-mark">“</p>
            <blockquote>Come for the bakllava.<br />Stay for <em>another.</em></blockquote>
            <p className="quote-credit">A sweet stop in the heart of old Berat</p>
          </Reveal>
        </section>

        <section className="reviews-section section-shell" id="reviews">
          <div className="reviews-heading">
            <Reveal className="section-index"><span>04</span><p>From our guests</p></Reveal>
            <Reveal delay={80}><h2>Sweet words,<br /><em>kindly shared.</em></h2></Reveal>
            <Reveal className="reviews-intro" delay={150}><p>Stories from the people who found us in Berat, stopped for one pastry, and often stayed for another.</p></Reveal>
          </div>
          <Reveal className="reviews-widget" delay={180}><GoogleReviews /></Reveal>
        </section>

        <section className="local-guide section-shell" aria-labelledby="local-guide-title">
          <Reveal className="local-guide-title">
            <p className="eyebrow">A sweet guide to Berat</p>
            <h2 id="local-guide-title">What to try<br /><em>at Tori.</em></h2>
          </Reveal>
          <div className="local-guide-grid">
            <Reveal delay={80}>
              <span>01</span>
              <h3>Traditional sweets in Berat</h3>
              <p>Start with handmade bakllava, the Albanian classic layered with walnuts, crisp filo and house syrup.</p>
            </Reveal>
            <Reveal delay={140}>
              <span>02</span>
              <h3>Ice cream in Berat</h3>
              <p>Cool down after exploring the old town with creamy ice cream served fresh from our counter.</p>
            </Reveal>
            <Reveal delay={200}>
              <span>03</span>
              <h3>Cakes and Albanian desserts</h3>
              <p>Try zup, momblan, cherry cake and daily specialties made in small batches at Pasticeri Tori.</p>
            </Reveal>
          </div>
          <Reveal className="local-guide-sq" delay={220}><p lang="sq">Ëmbëlsira tradicionale, bakllava dhe akullore në Berat.</p></Reveal>
        </section>

        <section className="visit" id="visit">
          <div className="visit-copy">
            <Reveal className="section-index light"><span>05</span><p>Come by</p></Reveal>
            <Reveal delay={80}><h2>Meet us in<br /><em>the old town.</em></h2></Reveal>
            <Reveal className="visit-details" delay={150}>
              <address>Rruga Antipatrea<br />Berat, Albania</address>
              <p>In the museum neighbourhood,<br />a few steps from the old city.</p>
              <a className="button-link" href="https://maps.google.com/?q=Pasticeri+Tori+Berat" target="_blank" rel="noreferrer">Get directions <ArrowIcon /></a>
            </Reveal>
          </div>
          <div className="visit-image">
            <Image src="/tori-banner.webp" alt="The welcoming entrance of Pasticeri Tori" fill sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
        </section>
      </main>
    </div>
  );
}
