import { sanityClient, SanityArtwork, sanitizeArtwork, Artwork } from "./sanity";

// Helper: run a Sanity query if client is configured, throw if not
async function query<T>(query: string, params?: Record<string, unknown>): Promise<T> {
  if (!sanityClient) throw new Error("Sanity client not configured");
  return sanityClient.fetch<T>(query, params);
}

// Query all artworks
export async function getAllArtworks(): Promise<Artwork[]> {
  const results = await query<SanityArtwork[]>(`*[_type == "artwork"] | order(year desc)`);
  return results.map(sanitizeArtwork);
}

// Query featured artworks for the home page
export async function getFeaturedArtworks(): Promise<Artwork[]> {
  const results = await query<SanityArtwork[]>(`*[_type == "artwork" && featured == true] | order(year desc)`);
  return results.map(sanitizeArtwork);
}

// Query a single artwork by slug
export async function getArtworkBySlug(slug: string): Promise<Artwork | null> {
  const result = await query<SanityArtwork>(`*[_type == "artwork" && slug.current == $slug][0]`, { slug });
  return result ? sanitizeArtwork(result) : null;
}

// Query artworks by category
export async function getArtworksByCategory(category: string): Promise<Artwork[]> {
  const results = await query<SanityArtwork[]>(`*[_type == "artwork" && category == $category] | order(year desc)`, { category });
  return results.map(sanitizeArtwork);
}

// Query available artworks for the shop page
export async function getAvailableArtworks(): Promise<Artwork[]> {
  const results = await query<SanityArtwork[]>(`*[_type == "artwork" && available == true] | order(year desc)`);
  return results.map(sanitizeArtwork);
}

// Get all unique categories
export async function getCategories(): Promise<string[]> {
  const results = await query<string[]>(`*[_type == "artwork"][].category | unique()`);
  return results || [];
}
