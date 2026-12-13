import { worries } from "@/content/book";
import { Kicker, Reveal } from "../ui";

const devaNums = ["०१", "०२", "०३"];

export function Worries() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:px-8 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <Kicker>For the parent who</Kicker>
            <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
              wants to pass on their roots, but isn&apos;t sure <span className="italic text-sindoor">where to begin.</span>
            </h2>
          </div>
        </div>

        <ol className="md:col-span-7">
          {worries.map((w, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="grid grid-cols-[2.75rem_1fr] gap-3 border-t border-ink/15 py-7 last:border-b md:grid-cols-[4rem_1fr] md:gap-4 md:py-10">
                <span className="font-deva text-2xl text-haldi md:text-3xl">{devaNums[i]}</span>
                <p className="text-lg leading-relaxed md:text-2xl">
                  <span className="font-display font-medium">{w.lead}</span>{" "}
                  <span className="text-ink-soft">{w.rest}</span>
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
