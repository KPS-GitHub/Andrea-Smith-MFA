import { createClient, ImageUrlBuilder } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

// Sanity client configuration
// Uses environment variables for secure access
// Only create client if projectId is configured
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2024-01-01";

let sanityClient: ReturnType<typeof createClient> | null = null;

if (projectId) {
  sanityClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true, // CDN cache for better performance
    token: process.env.SANITY_TOKEN,
  });
}

export { sanityClient };

// Sanity image URL builder helper
const imageBuilder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlFor(source: string | null) {
  if (!imageBuilder || !source) return null;
  return imageBuilder.image(source);
}

// Artwork type matching Sanity schema
export interface Artwork {
  _id: string;
  _type: "artwork";
  title: string;
  slug: { _type: "slug"; current: string };
  description: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  available: boolean;
  image: {
    _type: "image";
    asset: { _ref: string };
    alt?: string;
    hotspot?: {
      x: number;
      y: number;
      height: number;
      width: number;
    };
  };
  category: string;
  featured: boolean;
  stripeLink?: string;
}

// Sanity response type (fields may be null before processing)
export interface SanityArtwork {
  _id: string;
  _type: "artwork";
  title: string;
  slug: { _type: "slug"; current: string };
  description: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  available: boolean;
  image: {
    _type: "image";
    asset: { _ref: string };
    alt?: string;
    hotspot?: {
      x: number;
      y: number;
      height: number;
      width: number;
    };
  } | null;
  category: string;
  featured: boolean;
  stripeLink?: string;
}

// Convert Sanity response to clean Artwork type
export function sanitizeArtwork(artwork: SanityArtwork): Artwork {
  return {
    ...artwork,
    image: artwork.image || {
      _type: "image",
      asset: { _ref: "" },
    },
  };
}
