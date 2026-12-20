import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";
import { portrait, siteUrl } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified until reliable content-update dates are maintained.
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/gallery` },
    { url: `${siteUrl}/about`, images: [`${siteUrl}${portrait.src}`] },
    ...artworks.map((a) => ({
      url: `${siteUrl}/gallery/${a.slug}`,
      images: [`${siteUrl}${a.src}`],
    })),
  ];
}
