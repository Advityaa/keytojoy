import { pillars } from "@/content/book";
import { Kicker, Reveal } from "../ui";

export function Pillars() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 sm:pt-24 md:px-8 md:pt-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Kicker>How it works</Kicker>
          <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
            Four little steps on <span className="italic text-sindoor">every page.</span>
          </h2>
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-8">
          {pillars.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <li className={`h-full rounded-2xl p-4 sm:rounded-3xl sm:p-7 ${p.color}`}>
                <span className="font-display text-xs text-ink-soft sm:text-sm">0{i + 1}</span>
                <h3 className="font-display mt-3 text-xl font-medium sm:mt-6 sm:text-3xl">{p.name}</h3>
                <p className="mt-1.5 text-sm leading-snug text-ink-soft sm:mt-2 sm:text-base">{p.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
