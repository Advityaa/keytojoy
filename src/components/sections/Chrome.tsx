"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { book } from "@/content/book";
import { SunBurst } from "../illustrations";
import { BuyButton } from "../ui";

const navLinks = [
  { href: "/#inside", label: "Inside the book" },
  { href: "/about", label: "About us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  // Close the store chooser on outside tap/click or Escape
  useEffect(() => {
    if (!buyOpen) return;
    const onDown = (e: PointerEvent) => {
      if (buyRef.current && !buyRef.current.contains(e.target as Node)) setBuyOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBuyOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [buyOpen]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid || menuOpen ? "border-b border-ink/10 bg-paper/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          {/* 698px source, served at 96px (1x) / 256px (2x+) so it stays sharp on retina phones */}
          <Image
            src="/images/logo.png"
            alt={`${book.publisher} logo`}
            width={96}
            height={96}
            quality={90}
            priority
            className="h-11 w-11 drop-shadow-sm md:h-14 md:w-14"
          />
          <span className="font-display text-xl font-semibold">{book.publisher}</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-8">
          <div className="hidden gap-8 text-sm font-semibold md:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-sindoor">
                {l.label}
              </Link>
            ))}
          </div>
          <div ref={buyRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setBuyOpen((o) => !o);
                setMenuOpen(false);
              }}
              aria-expanded={buyOpen}
              aria-haspopup="menu"
              className="flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-sindoor"
            >
              Buy now
              <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${buyOpen ? "rotate-180" : ""}`} aria-hidden>
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <AnimatePresence>
              {buyOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-2 shadow-[0_18px_40px_-12px_rgba(60,30,10,.35)]"
                >
                  <p className="px-3 pt-1.5 pb-2 text-[11px] font-semibold tracking-[0.18em] text-ink-soft uppercase">Choose a store</p>
                  {[
                    { label: "Amazon", url: book.amazonUrl },
                    { label: "Flipkart", url: book.flipkartUrl },
                  ].map((st) => (
                    <a
                      key={st.label}
                      role="menuitem"
                      href={st.url}
                      target="_blank"
                      rel="noopener"
                      onClick={() => setBuyOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition hover:bg-paper-deep"
                    >
                      Buy on {st.label}
                      <span className="text-sindoor">→</span>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* Menu button: phones and small tablets only */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen((o) => !o);
              setBuyOpen(false);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full md:hidden"
          >
            <span className="relative block h-3.5 w-5" aria-hidden>
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-5 rounded bg-ink transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
          >
            <div className="px-5 pt-2 pb-6">
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-display flex items-center justify-between py-4 text-2xl font-medium"
                    >
                      {l.label}
                      <span className="text-base text-sindoor">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={book.amazonUrl} target="_blank" rel="noopener" className="rounded-xl bg-sindoor py-3.5 text-center text-sm font-semibold text-paper">
                  Buy on Amazon
                </a>
                <a href={book.flipkartUrl} target="_blank" rel="noopener" className="rounded-xl border-2 border-ink py-3 text-center text-sm font-semibold">
                  Buy on Flipkart
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 text-center sm:py-32 md:py-44">
      <SunBurst className="absolute top-1/2 left-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-20" rays={36} />
      <div className="relative mx-auto max-w-3xl px-5">
        <h2 className="font-display text-[2.6rem] leading-[1.05] font-medium sm:text-5xl md:text-7xl">
          The prayer you grew up with, <span className="italic text-sindoor">now in their little hands.</span>
        </h2>
        <p className="mt-6 text-lg text-ink-soft md:mt-8">Start tonight. Your future self, and their future self, will thank you.</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-5 md:mt-10">
          <BuyButton>Order on Amazon</BuyButton>
          <BuyButton store="flipkart" variant="outline">Order on Flipkart</BuyButton>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-night py-12 text-paper/70 md:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center text-sm md:flex-row md:px-8 md:text-left">
        <div><p className="font-display text-xl font-semibold text-paper">{book.publisher}</p><p className="text-xs">{book.publisherLine}</p></div>
        <p className="leading-relaxed">
          Verse of the week, reels &amp; giveaways on{" "}
          <a href={book.instagram.url} target="_blank" rel="noopener" className="font-semibold text-haldi">
            Instagram {book.instagram.handle}
          </a>
          <br />
          Orders &amp; bulk enquiries on{" "}
          <a href={book.whatsappUrl} target="_blank" rel="noopener" className="font-semibold text-haldi">
            WhatsApp {book.whatsappDisplay}
          </a>
        </p>
        <div className="text-center md:text-right">
          <p className="flex justify-center gap-5 font-semibold text-paper md:justify-end">
            <Link href="/about" className="hover:text-haldi">About us</Link>
            <Link href="/faq" className="hover:text-haldi">FAQ</Link>
            <Link href="/contact" className="hover:text-haldi">Contact</Link>
          </p>
          <p className="mt-2">ISBN {book.isbn} · © {new Date().getFullYear()} {book.publisher}</p>
        </div>
      </div>
    </footer>
  );
}
