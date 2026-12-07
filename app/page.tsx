import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import JsonLDSchema from "@/components/JsonLDSchema";
import { getFeaturedArtworks } from "@/lib/sanityQueries";
import { artworks as seedArtworks } from "@/gallery/artworks";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

// Use seed data when Sanity is not configured
async function getFeatured(): Promise<
  Array<{
    id: string;
    slug: string;
    title: string;
    image: string;
    year: number;
    available: boolean;
    featured: boolean;
  }>
> {
  try {
    const data = await getFeaturedArtworks();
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
  return seedArtworks.filter((a) => a.featured).map((a) => ({ ...a, featured: true }));
}

export default async function HomePage() {
  const featured = await getFeatured();

  const featuredArtworks = featured.map((a) => ({
    name: a.title,
    image: `${baseUrl}/gallery/${a.slug}`,
    description: `Featured pastel landscape by Andrea Smith.`,
  }));

  return (
    <>
      <JsonLDSchema
        type="organization"
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Andrea Smith Fine Art",
          url: baseUrl,
          sameAs: ["https://instagram.com", "https://facebook.com"],
        }}
      />
      <JsonLDSchema
        type="webpage"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Andrea Smith — Fine Art Portfolio",
          description: "Original pastel landscapes and available works by Andrea Smith.",
          url: baseUrl,
        }}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 px-4 sm:px-8 lg:px-12 max-w-content mx-auto">
        <div className="text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-text-primary tracking-tight leading-tight mb-6">
            Andrea Smith
          </h1>
          <p className="text-text-secondary text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Pastel landscapes exploring the quiet beauty of light, color, and the subtle interplay between cool tones and warm accents.
          </p>
          <a
            href="#works"
            className="inline-block px-8 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
          >
            View Collection
          </a>
        </div>
      </section>

      {/* Featured Works Section */}
      <section id="works" className="px-4 sm:px-8 lg:px-12 max-w-content mx-auto pb-16 sm:pb-24 lg:pb-32">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text-primary tracking-tight text-center mb-10 sm:mb-12">
          Selected Works
        </h2>
        <GalleryGrid artworks={featured} emptyMessage="No featured artworks at this time." />

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="/gallery"
            className="inline-block px-8 py-3 text-sm font-medium tracking-widest uppercase text-accent-primary border border-accent-primary hover:bg-accent-primary hover:text-bg-primary rounded-md transition-colors duration-150 ease-out"
          >
            View All Works
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
