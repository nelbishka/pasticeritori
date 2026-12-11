"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  const close = () => setOpen(false);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <a href="#" className="brand" aria-label="Pasticeri Tori home">
        <Image src="/logo.png" alt="Pasticeri Tori" width={1400} height={750} priority />
      </a>
      <nav aria-label="Main navigation">
        <a href="#akullore" onClick={close}>Ice cream</a>
        <a href="#selection" onClick={close}>Selection</a>
        <a href="#visit" onClick={close}>Visit</a>
      </nav>
      <a href="#visit" className="header-cta">Berat, AL <span>↗</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><i /><i /></button>
    </header>
  );
}
