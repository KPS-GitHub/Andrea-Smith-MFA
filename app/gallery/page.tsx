import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import JsonLDSchema from "@/components/JsonLDSchema";
import { getAllArtworks, getAvailableArtworks } from "@/lib/sanityQueries";
import { artworks as seedArtworks } from "@/gallery/artworks";
import { Suspense } from "react";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

async function getArtworks(availableOnly: boolean) {
  try {
    const data = availableOnly ? await getAvailableArtworks() : await getAllArtworks();
    if (data.length > 0) {
      return data.map((a) => ({
        id: a._id,
        slug: a.slug.current,
        title: a.title,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=750&fit=crop",
        year: a.year,
        available: a.available,
        featured: a.featured,
      }));
    }
  } catch {
    // Fall through to seed data
  }
  return availableOnly
    ? seedArtworks.filter((a) => a.available).map((a) => ({ ...a, available: true }))
    : seedArtworks.map((a) => ({ ...a }));
}

interface GalleryPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const availableOnly = searchParams.available === "true";
  const artworks = await getArtworks(availableOnly);

  return (
    <>
      <JsonLDSchema
        type="webpage"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: availableOnly ? "Available Works — Andrea Smith" : "All Works — Andrea Smith",
          description: availableOnly
            ? "Original pastel landscapes available for purchase."
            : "A complete collection of Andrea Smith's pastel landscapes.",
          url: `${baseUrl}/gallery${availableOnly ? "?available=true" : ""}`,
          isPartOf: { "@type": "WebSite", name: "Andrea Smith Fine Art Portfolio", url: baseUrl },
        }}
      />
      <Header />

      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 px-4 sm:px-8 lg:px-12 max-w-content mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-primary tracking-tight mb-4">
            {availableOnly ? "Available Works" : "All Works"}
          </h1>
          <p className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto">
            {availableOnly
              ? "Original pastel landscapes available for purchase."
              : "A complete collection of Andrea Smith's pastel landscapes."}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <Suspense fallback={null}>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <a
              href="/gallery"
              className={`px-4 py-2 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors duration-150 ease-out ${
                !availableOnly
                  ? "bg-accent-primary text-bg-primary"
                  : "text-text-secondary hover:bg-bg-tertiary"
              }`}
            >
              All
            </a>
            <a
              href="/gallery?available=true"
              className={`px-4 py-2 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors duration-150 ease-out ${
                availableOnly
                  ? "bg-accent-primary text-bg-primary"
                  : "text-text-secondary hover:bg-bg-tertiary"
              }`}
            >
              Available
            </a>
          </div>
        </Suspense>

        {/* Gallery Grid */}
        <GalleryGrid artworks={artworks} emptyMessage={availableOnly ? "No available works at this time." : "No artworks found."} />
      </main>

      <Footer />
    </>
  );
}
