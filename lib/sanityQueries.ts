import { sanityClient, SanityArtwork, sanitizeArtwork, Artwork } from "./sanity";

// Query all artworks
export async function getAllArtworks(): Promise<Artwork[]> {
  const query = `*[_type == "artwork"] | order(year desc)`;
  const results = await sanityClient.fetch<SanityArtwork[]>(query);
  return results.map(sanitizeArtwork);
}

// Query featured artworks for the home page
export async function getFeaturedArtworks(): Promise<Artwork[]> {
  const query = `*[_type == "artwork" && featured == true] | order(year desc)`;
  const results = await sanityClient.fetch<SanityArtwork[]>(query);
  return results.map(sanitizeArtwork);
}

// Query a single artwork by slug
export async function getArtworkBySlug(slug: string): Promise<Artwork | null> {
  const query = `*[_type == "artwork" && slug.current == $slug][0]`;
  const result = await sanityClient.fetch<SanityArtwork>(query, { slug });
  return result ? sanitizeArtwork(result) : null;
}

// Query artworks by category
export async function getArtworksByCategory(category: string): Promise<Artwork[]> {
  const query = `*[_type == "artwork" && category == $category] | order(year desc)`;
  const results = await sanityClient.fetch<SanityArtwork[]>(query, { category });
  return results.map(sanitizeArtwork);
}

// Query available artworks for the shop page
export async function getAvailableArtworks(): Promise<Artwork[]> {
  const query = `*[_type == "artwork" && available == true] | order(year desc)`;
  const results = await sanityClient.fetch<SanityArtwork[]>(query);
  return results.map(sanitizeArtwork);
}

// Get all unique categories
export async function getCategories(): Promise<string[]> {
  const query = `*[_type == "artwork"][].category | unique()`;
  const results = await sanityClient.fetch<string[]>(query);
  return results || [];
}
