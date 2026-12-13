import type { Metadata } from "next";
import Image from "next/image";
import { AuthorPhoto } from "@/components/AuthorPhoto";
import { BookCover } from "@/components/BookCover";
import { FinalCta, Footer, Nav, StickyBuy } from "@/components/sections/Chrome";
import { BuyButton, Kicker, Reveal } from "@/components/ui";
import { book, pillars } from "@/content/book";

const description = `Meet ${book.author}, two mothers and devotional writers, and the story behind ${book.title}, published by ${book.publisher}.`;

export const metadata: Metadata = {
  title: "About Us: The Authors & the Book",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${book.publisher}: ${book.author}`,
    description,
    url: "/about",
    siteName: book.publisher,
    type: "website",
    locale: "en_IN",
  },
};

export default function AboutPage() {
  const facts = [...book.bookFacts, { label: "Written & designed by", value: book.author }, { label: "ISBN", value: book.isbn }];

  return (
    <>
      <Nav />
      <main>
        {/* Intro */}
        <header className="mx-auto max-w-6xl px-5 pt-36 pb-20 md:px-8 md:pt-48 md:pb-28">
          <Kicker>About {book.publisher}</Kicker>
          <h1 className="font-display max-w-4xl text-5xl leading-[1.02] font-medium tracking-tight md:text-7xl">
            Two mothers, <span className="italic text-sindoor">one shared mission.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{book.authorsAbout}</p>
        </header>

        {/* Authors */}
        <section aria-labelledby="authors-heading" className="mx-auto max-w-6xl px-5 pb-28 md:px-8 md:pb-36">
          <h2 id="authors-heading" className="sr-only">
            Meet the authors
          </h2>
          <div className="grid gap-16 md:grid-cols-2 md:gap-12">
            {book.authors.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.1}>
                <article>
                  <AuthorPhoto name={a.name} photo={a.photo} className={i % 2 ? "md:rotate-[1.5deg]" : "md:rotate-[-1.5deg]"} />
                  <h3 className="font-hand mt-8 text-4xl text-sindoor">{a.name}</h3>
                  <p className="font-display mt-2 text-2xl font-medium italic">{a.lead}</p>
                  <p className="mt-3 text-lg text-ink-soft">{a.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="font-display mx-auto mt-20 max-w-3xl text-center text-3xl leading-snug italic md:text-4xl">
            &ldquo;{book.authorsClosing}&rdquo;
          </p>
        </section>

        {/* A note from the heart */}
        <section aria-labelledby="note-heading" className="px-5 pb-28 md:px-8 md:pb-36">
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] border-2 border-dashed border-haldi bg-white/50 px-7 py-14 text-center md:px-16 md:py-20">
            <div className="flex justify-center">
              <Kicker>A note from the heart</Kicker>
            </div>
            <h2 id="note-heading" className="sr-only">
              A note from the heart
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{book.heartNote.body}</p>
            <div className="mx-auto mt-10 h-px w-24 bg-haldi" />
            <p className="mt-10 text-sm font-semibold tracking-[0.18em] text-ink-soft uppercase">{book.heartNote.hopeLead}</p>
            <p className="font-display mt-4 text-3xl leading-snug font-medium text-sindoor italic md:text-4xl">
              {book.heartNote.hope.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>
        </section>

        {/* The book */}
        <section aria-labelledby="book-heading" className="bg-paper-deep py-28 md:py-36">
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-12 md:px-8">
            <Reveal className="mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-none">
              <BookCover className="rotate-[-2deg]" />
            </Reveal>
            <div className="md:col-span-7">
              <Kicker>The book</Kicker>
              <h2 id="book-heading" className="font-display text-4xl leading-tight font-medium md:text-5xl">
                {book.title}: <span className="italic text-sindoor">{book.tagline}</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                The Hanuman Chalisa you grew up with, made for your child to <em>understand</em>, not just recite. Every chaupai
                comes with a simple meaning, word-by-word explanations, questions for you to ask, and a fun activity.
              </p>

              <ol className="mt-10 grid gap-3 sm:grid-cols-2">
                {pillars.map((p, i) => (
                  <li key={p.name} className={`rounded-2xl p-5 ${p.color}`}>
                    <span className="font-display text-sm text-ink-soft">0{i + 1}</span>
                    <p className="font-display mt-1 text-xl font-medium">{p.name}</p>
                    <p className="mt-1 text-sm text-ink-soft">{p.body}</p>
                  </li>
                ))}
              </ol>

              <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-ink/15 pt-8 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">{f.label}</dt>
                    <dd className="font-display mt-1 text-lg">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <BuyButton />
                <BuyButton store="flipkart" variant="outline" />
              </div>
            </div>
          </div>
        </section>

        {/* Keepsake + publisher */}
        <section className="mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-36">
          <div className="grid items-center gap-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <Kicker>A forever keepsake</Kicker>
              <h2 className="font-display text-4xl leading-tight font-medium md:text-5xl">
                A gift of blessings <span className="italic text-sindoor">for a lifetime.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Written and designed by {book.author}, every page is made to be coloured, talked about and kept, so the
                prayer your child learns today stays with them as they grow.
              </p>
              <div className="mt-12 border-t border-ink/15 pt-8">
                <p className="font-display text-2xl font-medium">
                  Published by {book.publisher}
                  <span className="ml-2 text-base font-normal text-ink-soft italic">{book.publisherLine}</span>
                </p>
                <p className="mt-2 text-lg text-ink-soft">{book.publisherAbout}</p>
              </div>
            </div>
            <Reveal className="md:col-span-5">
              <figure className="mx-auto w-[300px] rotate-[3deg] bg-white p-3 pb-12 shadow-[0_20px_40px_-12px_rgba(60,30,10,.35)]">
                <Image
                  src={book.authorsImage}
                  alt={`Meet the Authors page from ${book.title}: ${book.author}`}
                  width={1250}
                  height={1600}
                  className="h-auto w-full"
                />
                <figcaption className="font-hand mt-3 text-center text-2xl">straight from the last page</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
      <StickyBuy />
    </>
  );
}
