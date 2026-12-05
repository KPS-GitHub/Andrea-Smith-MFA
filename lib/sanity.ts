import { createClient, ImageUrlBuilder } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

// Sanity client configuration
// Uses environment variables for secure access
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: true, // CDN cache for better performance
  token: process.env.SANITY_TOKEN,
});

// Sanity image URL builder helper
const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: string | null) {
  return source ? builder.image(source) : null;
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
