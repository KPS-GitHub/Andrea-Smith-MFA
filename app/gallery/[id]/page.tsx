import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLDSchema from "@/components/JsonLDSchema";
import { getArtworkBySlug } from "@/lib/sanityQueries";
import { artworks as seedArtworks } from "@/gallery/artworks";
import Link from "next/link";
import DetailPanel from "@/components/DetailPanel";
import { notFound } from "next/navigation";
import ArtworkImageClient from "@/components/ArtworkImageClient";
import ArtworkPlaceholder from "@/components/ArtworkPlaceholder";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

interface DetailPageProps {
  params: {
    id: string;
  };
}

async function getArtwork(slug: string) {
  try {
    const data = await getArtworkBySlug(slug);
    if (data) {
      return {
        id: data._id,
        slug: data.slug.current,
        title: data.title,
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=1500&fit=crop",
        year: data.year,
        available: data.available,
        description: data.description,
        medium: data.medium,
        dimensions: data.dimensions,
        price: data.price,
        category: data.category,
        stripeLink: data.stripeLink,
      };
    }
  } catch {
    // Fall through to seed data
  }

  // Search seed data
  const seed = seedArtworks.find((a) => a.slug === slug);
  if (seed) {
    return {
      id: seed.id,
      slug: seed.slug,
      title: seed.title,
      image: seed.image,
      year: seed.year,
      available: seed.available,
      description: seed.description,
      medium: seed.medium,
      dimensions: seed.dimensions,
      price: seed.price,
      category: seed.category,
      stripeLink: seed.stripeLink,
    };
  }

  return null;
}

// Static params for ISR
export function generateStaticParams() {
  return seedArtworks.map((a) => ({ id: a.slug }));
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const artwork = await getArtwork(params.id);
  const seed = seedArtworks.find((a) => a.slug === params.id);
  const data = artwork || seed;

  if (!data) {
    return { title: "Artwork Not Found — Andrea Smith" };
  }

  return {
    title: `${data.title} — Andrea Smith`,
    description: data.description?.slice(0, 160) || `Original pastel artwork "${data.title}" by Andrea Smith. ${data.medium}, ${data.year}.`,
    openGraph: {
      title: `${data.title} — Andrea Smith`,
      description: data.description?.slice(0, 160) || `Original pastel artwork by Andrea Smith.`,
      type: "website",
      images: [{ url: `${baseUrl}/gallery/${data.slug}`, width: 1200, height: 1500 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.title} — Andrea Smith`,
      description: data.description?.slice(0, 160) || `Original pastel artwork by Andrea Smith.`,
    },
  };
}

export default async function ArtworkDetailPage({ params }: DetailPageProps) {
  const artwork = await getArtwork(params.id);

  if (!artwork) {
    notFound();
  }

  const artworkJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: artwork.title,
    description: artwork.description,
    contentUrl: artwork.image,
    artist: {
      "@type": "Person",
      name: "Andrea Smith",
      url: baseUrl,
    },
    dateCreated: artwork.year.toString(),
    contentSize: `${artwork.dimensions} — ${artwork.medium}`,
  };

  return (
    <>
      <JsonLDSchema type="artwork" data={artworkJsonLd} />
      <Header />

      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 px-4 sm:px-8 lg:px-12 max-w-content mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors duration-150 ease-out"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Gallery
          </Link>
        </div>

        {/* Artwork Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          {artwork.image.startsWith("data:") ? (
            <div className="bg-bg-secondary rounded-lg overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <ArtworkPlaceholder
                title={artwork.title}
                year={artwork.year}
                className="h-full"
              />
            </div>
          ) : (
            <ArtworkImageClient image={artwork.image} title={artwork.title} />
          )}

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-primary tracking-tight mb-4">
              {artwork.title}
            </h1>

            <p className="text-sm text-text-tertiary tracking-wider uppercase mb-6">
              {artwork.medium} · {artwork.year}
            </p>

            <div className="w-12 h-[1px] bg-border-default mb-6" />

            <p className="text-text-secondary leading-relaxed mb-6">
              {artwork.description}
            </p>

            {/* Metadata */}
            <div className="mb-6">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Dimensions</p>
              <p className="text-sm text-text-secondary">{artwork.dimensions}</p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Price</p>
              <p className="text-2xl text-text-primary font-serif">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 0,
                }).format(artwork.price)}
              </p>
            </div>

            {/* Status */}
            <div className="mb-8">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Availability</p>
              <p
                className={`text-sm font-medium ${
                  artwork.available ? "text-success" : "text-sold"
                }`}
              >
                {artwork.available ? "Available" : "Sold"}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              {artwork.stripeLink && artwork.available && (
                <a
                  href={artwork.stripeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-6 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
                >
                  Purchase
                </a>
              )}
              <a
                href={`mailto:andrea@example.com?subject=Inquiry: ${encodeURIComponent(artwork.title)}&body=I am interested in ${artwork.title} (${artwork.year}). Please provide more information.`}
                className="flex-1 text-center px-6 py-3 text-sm font-medium tracking-widest uppercase text-accent-primary border border-accent-primary hover:bg-accent-primary hover:text-bg-primary rounded-md transition-colors duration-150 ease-out"
              >
                Inquire
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
