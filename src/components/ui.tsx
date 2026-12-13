"use client";

import { motion } from "motion/react";
import { book } from "@/content/book";

const buyStyles = {
  // Saffron button, for light backgrounds
  primary:
    "bg-sindoor text-paper shadow-[0_6px_0_var(--color-sindoor-deep)] hover:shadow-[0_8px_0_var(--color-sindoor-deep)] active:shadow-[0_2px_0_var(--color-sindoor-deep)]",
  // Cream button, for saffron/dark backgrounds
  light:
    "bg-paper text-sindoor shadow-[0_6px_0_var(--color-haldi)] hover:shadow-[0_8px_0_var(--color-haldi)] active:shadow-[0_2px_0_var(--color-haldi)]",
  // Outlined secondary button, for light backgrounds
  outline:
    "border-2 border-ink text-ink shadow-[0_6px_0_var(--color-ink)] hover:shadow-[0_8px_0_var(--color-ink)] active:shadow-[0_2px_0_var(--color-ink)]",
  // Outlined secondary button, for saffron/dark backgrounds
  outlineLight:
    "border-2 border-paper text-paper shadow-[0_6px_0_var(--color-haldi)] hover:shadow-[0_8px_0_var(--color-haldi)] active:shadow-[0_2px_0_var(--color-haldi)]",
};

const stores = {
  amazon: { url: book.amazonUrl, label: "Buy on Amazon" },
  flipkart: { url: book.flipkartUrl, label: "Buy on Flipkart" },
};

export function BuyButton({
  children,
  className = "",
  variant = "primary",
  store = "amazon",
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: keyof typeof buyStyles;
  store?: keyof typeof stores;
}) {
  return (
    <a
      href={stores[store].url}
      target="_blank"
      rel="noopener"
      className={`group inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 font-semibold sm:w-auto transition-all hover:-translate-y-0.5 active:translate-y-1 ${buyStyles[variant]} ${className}`}
    >
      {children ?? stores[store].label}
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs md:mb-5 font-semibold tracking-[0.22em] uppercase ${light ? "text-haldi" : "text-sindoor"}`}>
      <span className={`h-px w-8 ${light ? "bg-haldi" : "bg-sindoor"}`} />
      {children}
    </p>
  );
}
