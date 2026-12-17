import type { Metadata } from "next";
import { AuthorPhoto } from "@/components/AuthorPhoto";
import { Footer, Nav } from "@/components/sections/Chrome";
import { Kicker, Reveal } from "@/components/ui";
import { book } from "@/content/book";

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
            {book.authors.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.1}>
                <article className="grid grid-cols-[7.5rem_1fr] items-center gap-x-5 md:block">
                  <AuthorPhoto name={a.name} photo={a.photo} className={`md:max-w-[360px] ${i % 2 ? "md:rotate-[1.5deg]" : "md:rotate-[-1.5deg]"}`} />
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
      </main>
      <Footer />
    </>
  );
}
