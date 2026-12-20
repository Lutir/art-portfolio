import Image from "next/image";
import Link from "next/link";
import type { ArtworkPreview } from "@/data/artworks";
export default function ArtworkCard({
  artwork,
  preload = false,
  headingLevel = "h3",
}: {
  artwork: ArtworkPreview;
  preload?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article
      className={`artwork artwork-${artwork.orientation}`}
      id={`artwork-${artwork.id}`}
    >
      <Link href={`/gallery/${artwork.slug}`}>
        <Image
          src={artwork.src}
          alt={artwork.alt}
          width={artwork.width}
          height={artwork.height}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1100px) 45vw, (min-width: 1900px) 532px, 28vw"
          preload={preload}
        />
        <div className="artwork-caption">
          <div>
            <Heading className="artwork-title">{artwork.title}</Heading>
            <p>
              {artwork.medium} · {artwork.year}
            </p>
          </div>
          <span aria-hidden="true">↗</span>
        </div>
      </Link>
    </article>
  );
}
