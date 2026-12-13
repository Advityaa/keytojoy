import type { Metadata } from "next";
import { Footer, Nav } from "@/components/sections/Chrome";
import { Kicker } from "@/components/ui";
import { book } from "@/content/book";

const description = `Get in touch with ${book.publisher} about ${book.title}: orders, bulk orders for schools, temples and return gifts, or just to say hello.`;

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${book.publisher}`,
    description,
    url: "/contact",
    siteName: book.publisher,
    type: "website",
    locale: "en_IN",
  },
};

type Channel = { label: string; value: string; note: string; href?: string };

export default function ContactPage() {
  const channels: Channel[] = [
    { label: "WhatsApp", value: book.whatsappDisplay, href: book.whatsappUrl, note: "Fastest way to reach us, for orders and bulk enquiries." },
    { label: "Instagram", value: book.instagram.handle, href: book.instagram.url, note: "Verse of the week, reels and giveaways. DMs open." },
    {
      label: "Email",
      value: book.contact.email,
      // Becomes a mailto: link once the [placeholder] in content/book.ts is replaced with a real address
      href: book.contact.email.startsWith("[") ? undefined : `mailto:${book.contact.email}`,
      note: "For schools, temples, events and press.",
    },
    { label: "Hours", value: book.contact.hours, note: "We'll get back to you as soon as we can." },
    { label: "Based in", value: book.contact.location, note: `Shipping across India via Amazon and Flipkart.` },
  ];

  return (
    <>
      <Nav />
      <main className="mx-auto min-h-[calc(100svh-9rem)] max-w-6xl px-5 pt-28 pb-16 sm:pb-24 md:px-8 md:pt-48 md:pb-36">
        <div className="grid gap-16 md:grid-cols-12">
          <header className="md:col-span-5">
            <Kicker>Contact us</Kicker>
            <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-tight md:text-6xl">
              We&apos;d love to <span className="italic text-sindoor">hear from you.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-ink-soft">
              Questions about the book, bulk orders for schools, temples, satsangs and return gifts, or a photo of your
              little one colouring their favourite chaupai: send it our way.
            </p>
          </header>

          <ul className="md:col-span-7">
            {channels.map((c) => (
              <li key={c.label} className="grid gap-1 border-t border-ink/15 py-7 last:border-b sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p className="pt-1 text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">{c.label}</p>
                <div>
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener"
                      className="font-display text-2xl font-medium text-sindoor underline decoration-haldi decoration-2 underline-offset-6 md:text-3xl"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="font-display text-2xl font-medium md:text-3xl">{c.value}</p>
                  )}
                  <p className="mt-1 text-ink-soft">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
