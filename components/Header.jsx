"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ADDRESS, MAPS_URL, NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    // Stay transparent while the pinned hero animation is on screen.
    const onScroll = () => {
      const hero = document.querySelector(".tori-hero");
      const heroArea = hero?.closest(".pin-spacer") ?? hero;
      setScrolled(heroArea ? heroArea.getBoundingClientRect().bottom <= 80 : window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock page scroll, close on Escape or when the screen gets wide.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-locked");
    const onKey = e => { if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.classList.remove("menu-locked");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  // Close first, then scroll once the page is scrollable again.
  const goTo = (e, href) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    });
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
        <a href="#" className="brand" aria-label="Pasticeri Tori home">
          <Image src="/logo.webp" alt="Pasticeri Tori" width={1400} height={750} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a href={MAPS_URL} target="_blank" rel="noreferrer" className="header-cta">Berat, AL <span>↗</span></a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <i /><i />
        </button>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((l, i) => (
            <a key={l.href} href={l.href} onClick={e => goTo(e, l.href)} style={{ "--i": i }}>
              <span>{String(i + 1).padStart(2, "0")}</span>{l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <address>{ADDRESS[0]}<br />{ADDRESS[1]}</address>
          <div className="mobile-menu-actions">
            <a className="mobile-menu-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="mobile-menu-map" href={MAPS_URL} target="_blank" rel="noreferrer">Directions ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}
