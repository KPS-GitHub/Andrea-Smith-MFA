// Seed data for local development (before Sanity is connected)
// Replace with Sanity queries in production

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  description: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  available: boolean;
  image: string; // placeholder color for seed data
  category: string;
  featured: boolean;
  stripeLink?: string;
}

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "Morning Light on the Coast",
    slug: "morning-light-coast",
    description:
      "A soft pastel landscape capturing the first light breaking over a misty coastline. Cool blue-green undertones give way to warm amber and coral accents as the sun rises.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "24 × 36 in",
    price: 3200,
    available: true,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=750&fit=crop",
    category: "landscape",
    featured: true,
    stripeLink: "https://buy.stripe.com/test_morning_light",
  },
  {
    id: "2",
    title: "Golden Valley",
    slug: "golden-valley",
    description:
      "Rolling hills bathed in late afternoon warmth. The cool shadows beneath contrast with the golden light sweeping across the ridgeline.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "20 × 30 in",
    price: 2800,
    available: true,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=750&fit=crop",
    category: "landscape",
    featured: true,
    stripeLink: "https://buy.stripe.com/test_golden_valley",
  },
  {
    id: "3",
    title: "Still Waters",
    slug: "still-waters",
    description:
      "A reflective lake scene where the cool blue-green water mirrors the sky above. Warm orange highlights from the setting sun dance on the surface.",
    year: 2023,
    medium: "Pastel on paper",
    dimensions: "18 × 24 in",
    price: 2400,
    available: false,
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d730e4?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_still_waters",
  },
  {
    id: "4",
    title: "Autumn Ridge",
    slug: "autumn-ridge",
    description:
      "A distant mountain ridge glowing with the warmth of autumn. Cool blue-green shadows in the foreground contrast with the fiery oranges and reds above.",
    year: 2023,
    medium: "Pastel on paper",
    dimensions: "24 × 36 in",
    price: 3600,
    available: true,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=750&fit=crop",
    category: "landscape",
    featured: true,
    stripeLink: "https://buy.stripe.com/test_autumn_ridge",
  },
  {
    id: "5",
    title: "Desert Bloom",
    slug: "desert-bloom",
    description:
      "A desert landscape at dawn, where cool blue shadows slowly give way to warm yellow and coral light. Wildflowers add touches of unexpected color.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "16 × 20 in",
    price: 2000,
    available: true,
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_desert_bloom",
  },
  {
    id: "6",
    title: "Coastal Fog",
    slug: "coastal-fog",
    description:
      "Misty cliffs along the Pacific coast. Cool blue-green tones dominate the fog, with warm yellow light breaking through in the distance.",
    year: 2023,
    medium: "Pastel on paper",
    dimensions: "20 × 30 in",
    price: 2600,
    available: true,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_coastal_fog",
  },
  {
    id: "7",
    title: "Sunset Over Pines",
    slug: "sunset-over-pines",
    description:
      "A pine forest silhouetted against a vibrant sunset. The cool dark greens of the trees contrast with the warm orange and red sky.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "24 × 36 in",
    price: 3400,
    available: false,
    image: "https://images.unsplash.com/photo-1448375240586-88278757d31a?w=600&h=750&fit=crop",
    category: "landscape",
    featured: true,
    stripeLink: "https://buy.stripe.com/test_sunset_pines",
  },
  {
    id: "8",
    title: "River Bend",
    slug: "river-bend",
    description:
      "A winding river cutting through a valley of cool blue-green hills. Warm amber light catches the water and the autumn foliage along the banks.",
    year: 2023,
    medium: "Pastel on paper",
    dimensions: "18 × 24 in",
    price: 2200,
    available: true,
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_river_bend",
  },
  {
    id: "9",
    title: "Mountain Silence",
    slug: "mountain-silence",
    description:
      "A solitary mountain peak rising above a sea of cool blue-green clouds. The warmest tones appear only in the last light on the summit.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "30 × 40 in",
    price: 4200,
    available: true,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_mountain_silence",
  },
  {
    id: "10",
    title: "Field of Light",
    slug: "field-of-light",
    description:
      "An open field where cool blue-green grasses meet a sky of warm yellow and orange light. A study in contrast and the quiet beauty of open space.",
    year: 2024,
    medium: "Pastel on paper",
    dimensions: "20 × 30 in",
    price: 2800,
    available: true,
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&h=750&fit=crop",
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_field_light",
  },
];
