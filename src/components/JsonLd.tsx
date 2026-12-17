import { book, faqs } from "@/content/book";

// Structured data (schema.org) tells Google, Bing and AI crawlers exactly what this page is about:
// a children's book, who publishes it, where to buy it, and the questions parents ask.
// Placeholders like "[4–10]" are left out automatically until they're filled in.

const hasPlaceholder = (s: string) => /\[[^\]]*\]/.test(s);
const stripTags = (s: string) => s.replace(/\[Confirm\]\s*/gi, "").trim();

function parseAges(ages: string) {
  if (hasPlaceholder(ages)) return null;
  const m = ages.match(/(\d+)\s*[–-]\s*(\d+)/);
  return m ? { min: Number(m[1]), max: Number(m[2]) } : null;
}

export function JsonLd() {
  const url = book.siteUrl;
  const orgId = `${url}/#organization`;
  const bookId = `${url}/#book`;
  const ages = parseAges(book.ages);
  const sameAs = [book.instagram.url];

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: book.publisher,
      url,
      slogan: book.publisherLine,
      description: book.publisherAbout,
      logo: `${url}/images/logo.png`,
      ...(sameAs.length ? { sameAs } : {}),
      address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: book.whatsappDisplay.replace(/\s/g, ""),
        email: book.contact.email,
        contactType: "sales",
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "10:00",
          closes: "17:00",
        },
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: book.publisher,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      url,
      name: book.seoTitle,
      description: book.metaDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": bookId },
      primaryImageOfPage: `${url}${book.coverImage}`,
    },
    {
      "@type": "Book",
      "@id": bookId,
      name: book.title,
      alternateName: ["Hanuman Chalisa Book for Children", "हनुमान चालीसा बच्चों के लिए"],
      description: book.metaDescription,
      url,
      image: [book.coverImage, book.backCoverImage].filter(Boolean).map((p) => `${url}${p}`),
      isbn: book.isbn,
      bookFormat: "https://schema.org/Paperback",
      inLanguage: ["hi", "en"],
      genre: ["Children's Books", "Religion & Spirituality", "Indian Culture", "Activity Book"],
      keywords: book.keywords.join(", "),
      about: [
        { "@type": "Thing", name: "Hanuman Chalisa", sameAs: "https://en.wikipedia.org/wiki/Hanuman_Chalisa" },
        { "@type": "Person", name: "Hanuman", sameAs: "https://en.wikipedia.org/wiki/Hanuman" },
      ],
      publisher: { "@id": orgId },
      author: book.authors.map((a) => ({ "@type": "Person", name: a.name, description: `${a.lead} ${a.bio}` })),
      audience: {
        "@type": "PeopleAudience",
        audienceType: "Children and parents",
        ...(ages ? { suggestedMinAge: ages.min, suggestedMaxAge: ages.max } : {}),
      },
      offers: [
        {
          "@type": "Offer",
          url: book.amazonUrl,
          availability: "https://schema.org/InStock",
          seller: { "@type": "Organization", name: "Amazon.in" },
        },
        {
          "@type": "Offer",
          url: book.flipkartUrl,
          availability: "https://schema.org/InStock",
          seller: { "@type": "Organization", name: "Flipkart" },
        },
      ],
    },
  ];

  return <LdScript data={{ "@context": "https://schema.org", "@graph": graph }} />;
}

/** FAQ markup, rendered only on /faq (Google requires it on the page that shows the questions). */
export function FaqJsonLd() {
  return (
    <LdScript
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${book.siteUrl}/faq#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) },
        })),
      }}
    />
  );
}

function LdScript({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
