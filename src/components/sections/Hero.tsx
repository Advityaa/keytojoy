"use client";

import { motion } from "motion/react";
import { book, pillars } from "@/content/book";
import { BookCover } from "../BookCover";
import { HandArrow, Sparkle, SunBurst } from "../illustrations";
import { BuyButton } from "../ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <header className="relative overflow-hidden pt-24 pb-14 md:pt-36 md:pb-32">
      <p
        aria-hidden
        className="pointer-events-none absolute -right-10 top-16 font-deva text-[22rem] leading-none text-transparent select-none md:text-[30rem]"
        style={{ WebkitTextStroke: "1.5px rgba(200,54,27,.12)" }}
      >
        हनुमान
      </p>

      {/* Phones: headline → cover → copy & buttons, so the book is on the first screen.
          md and up: text on the left, cover in a right-hand column spanning both rows. */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-y-10 px-5 md:grid-cols-12 md:gap-x-16 md:gap-y-0 md:px-8">
        <div className="md:col-span-7 md:row-start-1 md:self-end">
          {/* The h1 carries the search phrase ("Hanuman Chalisa for Kids"); the big headline below is the tagline. */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-1.5 text-xs text-ink-soft sm:text-sm md:mb-6"
          >
            <Sparkle className="h-3 w-3 text-haldi" />
            {book.title} · by {book.publisher}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="font-display text-[2.9rem] leading-[0.98] font-medium tracking-tight sm:text-[3.6rem] md:text-[5.4rem]"
          >
            Little Hands,
            <br />
            <span className="relative inline-block italic text-sindoor">
              Big Devotion.
              <svg viewBox="0 0 300 20" className="absolute -bottom-3 left-0 w-full" aria-hidden>
                <motion.path
                  d="M3 14 C80 4, 200 4, 297 12"
                  stroke="var(--color-haldi)"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.8, ease }}
                />
              </svg>
            </span>
          </motion.p>
        </div>

        <div className="relative mx-auto w-full max-w-[250px] sm:max-w-[320px] md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:max-w-none">
          <SunBurst className="absolute -top-12 left-1/2 w-[130%] -translate-x-1/2 animate-spin-slow opacity-30 md:-top-16" rays={28} />
          <div className="relative mx-auto w-[82%]">
            <motion.div
              initial={{ opacity: 0, rotate: -1, y: 40 }}
              animate={{ opacity: 1, rotate: -5, y: 0 }}
              whileHover={{ rotate: -1, y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 80, damping: 14 }}
              className="relative"
            >
              <BookCover />
            </motion.div>
            <div className="absolute -bottom-20 -left-24 hidden items-end gap-1 text-ink-soft md:flex">
              <HandArrow className="h-14 w-20 -scale-x-100 rotate-[200deg]" />
              <p className="font-hand max-w-[170px] -rotate-3 text-2xl leading-6">made for little hands</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:row-start-2 md:self-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="max-w-xl text-lg leading-relaxed text-ink-soft md:mt-9 md:text-xl"
          >
            The Hanuman Chalisa you grew up with, made for your child to <em>understand</em>, not just recite.
            Every chaupai comes with a simple meaning, word-by-word explanations, questions for you to ask, and a
            fun activity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 md:mt-10"
          >
            <BuyButton>Get your copy on Amazon</BuyButton>
            <BuyButton store="flipkart" variant="outline">Buy on Flipkart</BuyButton>
            <a href="#inside" className="mt-2 self-center font-semibold underline sm:mt-0 decoration-haldi decoration-2 underline-offset-8 hover:text-sindoor">
              See the real pages
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex max-w-lg flex-wrap items-center justify-center gap-x-2.5 gap-y-2 border-t border-ink/15 pt-6 font-display text-base sm:justify-start sm:gap-x-3 sm:text-xl md:mt-14"
          >
            {pillars.map((p, i) => (
              <li key={p.name} className="flex items-center gap-2.5 sm:gap-3">
                {p.name}
                {i < pillars.length - 1 && <Sparkle className="h-2.5 w-2.5 text-haldi" />}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </header>
  );
}
