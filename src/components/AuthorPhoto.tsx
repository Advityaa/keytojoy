import Image from "next/image";

/** Author headshot, or a soft placeholder with initials until the photo is added in content/book.ts. */
export function AuthorPhoto({ name, photo, className = "" }: { name: string; photo: string | null; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-haldi-soft md:rounded-[2rem] ${className}`}>
      {photo ? (
        <Image src={photo} alt={`${name}, co-author of Hanuman Chalisa for Kids`} fill sizes="(min-width: 768px) 520px, 160px" className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center" aria-label={`Photo of ${name} coming soon`} role="img">
          <span className="font-display text-4xl font-medium text-sindoor/70 italic md:text-7xl">{initials}</span>
        </div>
      )}
    </div>
  );
}
