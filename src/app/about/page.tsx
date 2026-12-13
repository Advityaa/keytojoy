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
  const facts = [
    { label: "Ages", value: book.ages },
    ...book.bookFacts,
    { label: "ISBN", value: book.isbn },
    { label: "Written & designed by", value: book.author, wide: true },
  ];

  return (
    <>
      <Nav />
      <main>
        {/* Intro */}
        <header className="mx-auto max-w-6xl px-5 pt-28 pb-12 md:px-8 md:pt-48 md:pb-28">
          <Kicker>About {book.publisher}</Kicker>
          <h1 className="font-display max-w-4xl text-[2.6rem] leading-[1.02] font-medium tracking-tight sm:text-5xl md:text-7xl">
            Two mothers, <span className="italic text-sindoor">one shared mission.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:mt-8 md:text-xl">{book.authorsAbout}</p>
        </header>

        {/* Authors */}
        <section aria-labelledby="authors-heading" className="mx-auto max-w-6xl px-5 pb-16 sm:pb-24 md:px-8 md:pb-36">
          <h2 id="authors-heading" className="sr-only">
            Meet the authors
          </h2>
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            {[...book.authors].reverse().map((a, i) => (
              <Reveal key={a.name} delay={i * 0.1}>
                <article className="grid grid-cols-[7.5rem_1fr] items-center gap-x-5 md:block">
                  <AuthorPhoto name={a.name} photo={a.photo} className={i % 2 ? "md:rotate-[1.5deg]" : "md:rotate-[-1.5deg]"} />
                  <div>
                    <h3 className="font-hand text-3xl text-sindoor md:mt-8 md:text-4xl">{a.name}</h3>
                    <p className="font-display mt-1 text-lg leading-snug font-medium italic md:mt-2 md:text-2xl">{a.lead}</p>
                  </div>
                  <p className="col-span-2 mt-4 text-base text-ink-soft sm:text-lg md:mt-3">{a.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="font-display mx-auto mt-12 max-w-3xl text-center text-2xl leading-snug italic sm:text-3xl md:mt-20 md:text-4xl">
            &ldquo;{book.authorsClosing}&rdquo;
          </p>
        </section>

        {/* A note from the heart */}
        <section aria-labelledby="note-heading" className="px-5 pb-16 sm:pb-24 md:px-8 md:pb-36">
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] border-2 border-dashed border-haldi bg-white/50 px-5 py-10 text-center sm:px-7 sm:py-14 md:px-16 md:py-20">
            <div className="flex justify-center">
              <Kicker>A note from the heart</Kicker>
            </div>
            <h2 id="note-heading" className="sr-only">
              A note from the heart
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg md:text-xl">{book.heartNote.body}</p>
            <div className="mx-auto mt-8 h-px w-24 bg-haldi md:mt-10" />
            <p className="mt-8 text-xs font-semibold tracking-[0.18em] sm:text-sm md:mt-10 text-ink-soft uppercase">{book.heartNote.hopeLead}</p>
            <p className="font-display mt-3 text-2xl leading-snug font-medium text-sindoor italic sm:text-3xl md:mt-4 md:text-4xl">
              {book.heartNote.hope.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>
        </section>

        {/* The book */}
        <section aria-labelledby="book-heading" className="bg-paper-deep py-16 sm:py-24 md:py-36">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-12 md:gap-16 md:px-8">
            <Reveal className="mx-auto w-full max-w-[220px] sm:max-w-[320px] md:col-span-5 md:max-w-none">
              <BookCover className="rotate-[-2deg]" />
            </Reveal>
            <div className="md:col-span-7">
              <Kicker>The book</Kicker>
              <h2 id="book-heading" className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
                {book.title}: <span className="italic text-sindoor">{book.tagline}</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                The Hanuman Chalisa you grew up with, made for your child to <em>understand</em>, not just recite. Every chaupai
                comes with a simple meaning, word-by-word explanations, questions for you to ask, and a fun activity.
              </p>

              <ol className="mt-8 grid grid-cols-2 gap-3 md:mt-10">
                {pillars.map((p, i) => (
                  <li key={p.name} className={`rounded-2xl p-4 sm:p-5 ${p.color}`}>
                    <span className="font-display text-sm text-ink-soft">0{i + 1}</span>
                    <p className="font-display mt-1 text-lg font-medium sm:text-xl">{p.name}</p>
                    <p className="mt-1 text-sm leading-snug text-ink-soft">{p.body}</p>
                  </li>
                ))}
              </ol>

              <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink/15 pt-6 sm:gap-x-8 md:mt-10 md:pt-8">
                {facts.map((f) => (
                  <div key={f.label} className={"wide" in f ? "col-span-2" : ""}>
                    <dt className="text-[11px] font-semibold tracking-[0.16em] sm:text-xs sm:tracking-[0.18em] text-ink-soft uppercase">{f.label}</dt>
                    <dd className="font-display mt-1 text-base sm:text-lg">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 md:mt-10">
                <BuyButton />
                <BuyButton store="flipkart" variant="outline" />
              </div>
            </div>
          </div>
        </section>

        {/* Keepsake + publisher */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:px-8 md:py-36">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <Kicker>A forever keepsake</Kicker>
              <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
                A gift of blessings <span className="italic text-sindoor">for a lifetime.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Written and designed by {book.author}, every page is made to be coloured, talked about and kept, so the
                prayer your child learns today stays with them as they grow.
              </p>
              <div className="mt-8 border-t border-ink/15 pt-6 md:mt-12 md:pt-8">
                <p className="font-display text-xl font-medium md:text-2xl">
                  Published by {book.publisher}
                  <span className="ml-2 text-base font-normal text-ink-soft italic">{book.publisherLine}</span>
                </p>
                <p className="mt-2 text-lg text-ink-soft">{book.publisherAbout}</p>
              </div>
            </div>
            <Reveal className="md:col-span-5">
              <figure className="mx-auto w-[230px] rotate-[3deg] sm:w-[300px] bg-white p-3 pb-12 shadow-[0_20px_40px_-12px_rgba(60,30,10,.35)]">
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
