import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import type { CSSProperties } from "react";
import { paintingSizes } from "./paintingSizes";

export default function HeroArtwork({ hero }: { hero: Artwork }) {
  return (
    <section
      className="single-painting"
      aria-label="Featured painting"
      style={{ "--art-ratio": hero.width / hero.height } as CSSProperties}
    >
      <Link href={`/gallery/${hero.slug}`} className="single-painting-image">
        <Image
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          sizes={paintingSizes(hero, "hero")}
          preload
        />
      </Link>
      <div className="single-painting-caption">
        <Link href={`/gallery/${hero.slug}`}>{hero.title}</Link>
        <p>
          {hero.medium} · {hero.year}
        </p>
      </div>
    </section>
  );
}
