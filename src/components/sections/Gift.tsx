import Image from "next/image";
import { book, occasions } from "@/content/book";
import { BookCover } from "../BookCover";
import { BuyButton, Kicker, Reveal } from "../ui";

export function Gift() {
  return (
    <section className="px-5 md:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden md:gap-14 rounded-[2rem] bg-sindoor px-6 py-12 text-paper sm:px-8 sm:py-16 md:grid-cols-12 md:px-16 md:py-20">
        <div className="md:col-span-7">
          <Kicker light>A meaningful gift for every occasion</Kicker>
          <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
            Skip the plastic toy.
            <br />
            <span className="italic text-haldi-soft">Gift a blessing</span> they&apos;ll keep.
          </h2>
          <p className="mt-5 max-w-lg text-lg text-paper/80 md:mt-6">
            Timeless stories. Stronger values. Happier, kinder children. Grandparents approve of it, and kids actually use it.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 sm:gap-x-8 md:mt-9">
            {occasions.map((o) => (
              <li key={o.name} className="border-t border-paper/25 pt-3">
                <p className="font-display text-base leading-snug font-medium sm:text-lg">{o.name}</p>
                <p className="mt-0.5 text-xs text-paper/70 sm:text-sm">{o.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 md:mt-10">
            <BuyButton variant="light">Gift a copy on Amazon</BuyButton>
            <BuyButton store="flipkart" variant="outlineLight">Gift on Flipkart</BuyButton>
          </div>
        </div>

        <Reveal className="relative mx-auto h-[300px] w-52 sm:h-[380px] sm:w-64 md:col-span-5 md:h-[440px] md:w-72">
          {book.backCoverImage && (
            <div className="absolute top-6 left-10 w-full rotate-[9deg] overflow-hidden rounded-r-xl rounded-l-[4px] shadow-2xl">
              <Image src={book.backCoverImage} alt="Back cover of Hanuman Chalisa for Kids by Key to Joy: Read, Connect, Activities, Understand" width={988} height={1280} />
            </div>
          )}
          <div className="absolute top-0 left-0 w-full -rotate-3">
            <BookCover />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
