import Image from "next/image";
import Link from "next/link";
import { book } from "@/content/book";
import { Kicker, Reveal } from "../ui";

export function Author() {
  return (
    <section id="author" className="mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-36">
      <div className="grid items-center gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <figure className="mx-auto w-[300px] rotate-[-3deg] bg-white p-3 pb-12 shadow-[0_20px_40px_-12px_rgba(60,30,10,.35)]">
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

        <Reveal className="md:col-span-7" delay={0.1}>
          <Kicker>Meet the authors</Kicker>
          <h2 className="font-display text-4xl leading-tight font-medium md:text-5xl">
            Two mothers, <span className="italic text-sindoor">one shared mission</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft md:text-xl">{book.authorsAbout}</p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {book.authors.map((a) => (
              <div key={a.name} className="border-t-2 border-haldi pt-5">
                <p className="font-hand text-3xl text-sindoor">{a.name}</p>
                <p className="font-display mt-2 text-lg font-medium italic">{a.lead}</p>
                <p className="mt-2 text-ink-soft">{a.bio}</p>
              </div>
            ))}
          </div>

          <p className="font-display mt-10 text-xl italic">{book.authorsClosing}</p>
          <Link href="/about" className="mt-6 inline-block font-semibold underline decoration-haldi decoration-2 underline-offset-8 hover:text-sindoor">
            Read our story →
          </Link>

          <div className="mt-12 flex items-start gap-5 border-t border-ink/15 pt-8">
            <div className="font-display grid h-14 w-14 shrink-0 place-items-center rounded-full bg-haldi-soft text-lg font-semibold text-sindoor">
              KJ
            </div>
            <div>
              <p className="font-display text-xl font-medium">
                Published by {book.publisher}
                <span className="ml-2 text-sm font-normal text-ink-soft italic">{book.publisherLine}</span>
              </p>
              <p className="mt-1 text-ink-soft">{book.publisherAbout}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
