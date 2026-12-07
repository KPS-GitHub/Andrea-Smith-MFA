import type { MetadataRoute } from "next";
import { getAllArtworks } from "@/lib/sanityQueries";
import { artworks as seedArtworks } from "@/gallery/artworks";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

  // Static pages
  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // Dynamic artwork pages
  let artworks: Array<{ slug: string; year: number }> = [];

  try {
    const data = await getAllArtworks();
    artworks = data.map((a) => ({ slug: a.slug.current, year: a.year }));
  } catch {
    // Fall back to seed data
    artworks = seedArtworks.map((a) => ({ slug: a.slug, year: a.year }));
  }

  const artworkPages: MetadataRoute.Sitemap = artworks.map((a) => ({
    url: `${baseUrl}/gallery/${a.slug}`,
    lastModified: new Date(a.year, 11, 31),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...artworkPages];
}
