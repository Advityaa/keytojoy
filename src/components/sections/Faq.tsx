"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { book, faqs } from "@/content/book";
import { Kicker } from "../ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:px-8 md:py-36">
      <div className="grid gap-6 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Kicker>Good to know</Kicker>
          <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
            Questions parents <span className="italic">ask us</span>
          </h2>
        </div>
        <div className="md:col-span-8">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-t border-ink/15 last:border-b">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6"
              >
                <span className="font-display text-lg font-medium sm:text-xl md:text-2xl">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-3xl leading-none text-sindoor">
                  +
                </motion.span>
              </button>
              {/* Answers stay in the HTML when closed so search engines can read them. */}
              <motion.div
                initial={false}
                animate={open === i ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
                aria-hidden={open !== i}
              >
                <p className="max-w-2xl pb-6 text-base text-ink-soft sm:text-lg md:pb-7">{f.a}</p>
                {f.contact && (
                  <div className="-mt-2 flex flex-wrap gap-4 pb-7 font-semibold">
                    <a href={book.whatsappUrl} target="_blank" rel="noopener" className="text-sindoor underline decoration-haldi decoration-2 underline-offset-6">
                      WhatsApp {book.whatsappDisplay}
                    </a>
                    <a href={book.instagram.url} target="_blank" rel="noopener" className="text-sindoor underline decoration-haldi decoration-2 underline-offset-6">
                      Instagram {book.instagram.handle}
                    </a>
                  </div>
                )}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
