import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/JsonLd";
import { FinalCta, Footer, Nav } from "@/components/sections/Chrome";
import { Faq } from "@/components/sections/Faq";
import { book } from "@/content/book";

const description = `Answers for parents about ${book.title}: the right age, languages, what's inside, activities and bulk orders.`;

export const metadata: Metadata = {
  title: "FAQ: Questions Parents Ask",
  description,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `${book.title}: FAQ`,
    description,
    url: "/faq",
    siteName: book.publisher,
    type: "website",
    locale: "en_IN",
  },
};

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <Nav />
      <main>
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
