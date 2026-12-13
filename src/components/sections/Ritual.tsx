import { ritual } from "@/content/book";
import { Diya, Moon } from "../illustrations";
import { Kicker, Reveal } from "../ui";

export function Ritual() {
  return (
    <section className="relative overflow-hidden bg-night py-16 sm:py-24 text-paper md:py-36">
      {Array.from({ length: 40 }).map((_, s) => (
        <span
          key={s}
          className="absolute animate-twinkle rounded-full bg-haldi-soft"
          style={{
            left: `${(s * 41) % 100}%`,
            top: `${(s * 67) % 100}%`,
            width: s % 3 === 0 ? 3 : 2,
            height: s % 3 === 0 ? 3 : 2,
            animationDelay: `${(s % 7) * 0.45}s`,
          }}
        />
      ))}
      <Moon className="absolute top-8 right-[6%] w-16 sm:w-24 md:top-14 md:right-[8%] md:w-36" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <div className="md:col-span-5">
          <Kicker light>The bedtime ritual</Kicker>
          <h2 className="font-display text-[2rem] leading-tight font-medium sm:text-4xl md:text-5xl">
            Ten minutes that become <span className="italic text-haldi">their favourite</span> part of the day.
          </h2>
          <p className="mt-6 max-w-md text-lg text-paper/70">
            No prep, no screens, no lecture. Just you, your child, and one page.
          </p>
          <Diya className="mt-12 hidden w-28 md:block" />
        </div>

        <ol className="relative md:col-span-7 md:pt-2">
          {ritual.map((r, i) => (
            <li key={r.time} className="relative flex gap-4 pb-8 last:pb-0 md:gap-7 md:pb-12">
              {i < ritual.length - 1 && (
                <span aria-hidden className="absolute top-12 bottom-1 left-5 border-l-2 border-dashed border-haldi/35" />
              )}
              <span className="font-display relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-haldi bg-night-soft text-lg text-haldi">
                {i + 1}
              </span>
              <Reveal delay={i * 0.08} className="min-w-0 pt-0.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-haldi/80 uppercase tabular-nums">{r.time} pm</p>
                <h3 className="font-display mt-1 text-xl font-medium md:text-2xl">{r.title}</h3>
                <p className="mt-2 text-paper/70">{r.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
