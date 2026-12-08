"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logos/idn-global.webp";
import partnerLogo from "@/assets/logos/idn-preneur-global-network.webp";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#program", label: "Program" },
  { href: "#agenda", label: "Agenda" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const topMarker = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const marker = topMarker.current;
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = NAV.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b));
        setActiveHref(`#${top.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={topMarker} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-5 w-px" />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
          scrolled || menuOpen ? "bg-brand-charcoal shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between gap-2">
          <Link className="flex items-center gap-1.5 sm:gap-2.5 text-white min-w-0" href="#home">
            <Image
              src={logo} loading="eager"
              alt="IDN Diaspora Business Summit"
              width={48}
              height={48}
              className="shrink-0 w-9 h-9 sm:w-12 sm:h-12"
            />
            <Image
              src={partnerLogo} loading="eager"
              alt=""
              width={45}
              height={60}
              className="shrink-0 w-[34px] h-11 sm:w-[45px] sm:h-[60px]"
            />

            <span className="leading-tight text-left font-black text-xs sm:text-sm lg:text-base tracking-tight whitespace-nowrap">
              IDN Diaspora
              <br />
              Business Summit
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-3 lg:gap-8 text-xs lg:text-sm font-semibold text-white">
            {NAV.map((item) => (
              <a
                key={item.href}
                className={`transition hover:text-brand-gold ${
                  activeHref === item.href ? "text-brand-gold" : ""
                }`}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal text-xs sm:text-sm font-semibold shadow-lg transition duration-200 whitespace-nowrap"
              href="#packages"
              onClick={() => setMenuOpen(false)}
            >
              Tickets <ArrowRight aria-hidden="true" size={14} className="ml-1.5 sm:ml-2" />
            </Link>
            <button
              type="button"
              className="md:hidden text-white p-1"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden bg-brand-charcoal px-4 pb-4 flex flex-col gap-1 text-white font-semibold">
            {NAV.map((item) => (
              <a
                key={item.href}
                className={`py-2.5 border-b border-white/10 transition hover:text-brand-gold ${
                  activeHref === item.href ? "text-brand-gold" : ""
                }`}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
