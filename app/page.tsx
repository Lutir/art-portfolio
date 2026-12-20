import Link from "next/link";
import { connection } from "next/server";
import { cache } from "react";
import { artworks } from "@/data/artworks";
import { pageMetadata } from "@/data/site";
import { serializeJsonLd, websiteSchema } from "@/data/schema";
import HeroArtwork from "./components/HeroArtwork";

export const metadata = pageMetadata(
  "Seattle Artist | Oil and Acrylic Paintings",
  "Paintings by Seattle artist Ritul Jain, including acrylic and oil landscapes, nature, cats, and everyday scenes.",
  "/",
);

// Pick once per request so the preload, painting and caption always agree.
const getFeaturedArtwork = cache(async () => {
  await connection();
  return artworks[Math.floor(Math.random() * artworks.length)];
});

export default async function Home() {
  const hero = await getFeaturedArtwork();

  return (
    <div className="home-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
      />
      <h1 className="sr-only">Oil and acrylic paintings by Seattle artist Ritul Jain</h1>
      <HeroArtwork hero={hero} />
      <div className="home-afterword">
        <p className="personal-hand">Sometimes it&apos;s a mountain view.<br />Sometimes just a cat staring out<br />the window while it rains.</p>
        <Link className="all-works-link" href="/gallery">ALL WORKS <span aria-hidden="true">→</span></Link>
      </div>

    </div>
  );
}
