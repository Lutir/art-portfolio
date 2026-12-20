import type { Metadata } from "next";
import { getArtwork, orderedArtworks, type Artwork } from "./artworks";

export const siteUrl = "https://art.rituljain.com";
export const siteName = "Ritul Jain";
export const blog = "https://blog.rituljain.com";
export const portrait = {
  src: "/ritul-jain-about-me.jpg",
  alt: "Ritul Jain",
  width: 2662,
  height: 3994,
};

const cover = getArtwork("the-house-in-the-valley") ?? orderedArtworks[0];

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image: Pick<Artwork, "src" | "alt" | "width" | "height"> = cover,
): Metadata {
  const pageTitle = `${title} — ${siteName}`;
  const { src, alt, width, height } = image;
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical: path },
    robots: { "max-image-preview": "large" },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: pageTitle,
      description,
      url: path,
      images: [{ url: src, alt, width, height }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [{ url: src, alt }],
    },
  };
}
