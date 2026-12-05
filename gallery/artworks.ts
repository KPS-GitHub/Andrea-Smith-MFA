// SVG placeholder generator for seed data
function createPlaceholder(color1: string, color2: string, title: string): string {
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1}"/>
          <stop offset="100%" style="stop-color:${color2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="750" fill="url(#g)"/>
      <text x="300" y="340" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="rgba(250,248,245,0.6)">${title}</text>
      <text x="300" y="380" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="rgba(250,248,245,0.4)">Andrea Smith</text>
    </svg>
  `)}`;
}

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
  image: string; // inline SVG data URI placeholder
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
    image: createPlaceholder("#3E5C58", "#5A8A86", "Morning Light on the Coast"),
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
    image: createPlaceholder("#2E4A46", "#4A7C73", "Golden Valley"),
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
    image: createPlaceholder("#4A7C73", "#6B9E98", "Still Waters"),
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
    image: createPlaceholder("#3E5C58", "#C86D51", "Autumn Ridge"),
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
    image: createPlaceholder("#2E4A46", "#E8C07D", "Desert Bloom"),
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
    image: createPlaceholder("#5A8A86", "#8CB4B0", "Coastal Fog"),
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
    image: createPlaceholder("#2E4A46", "#C86D51", "Sunset Over Pines"),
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
    image: createPlaceholder("#4A7C73", "#E8C07D", "River Bend"),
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
    image: createPlaceholder("#3E5C58", "#C86D51", "Mountain Silence"),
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
    image: createPlaceholder("#5A8A86", "#E8C07D", "Field of Light"),
    category: "landscape",
    featured: false,
    stripeLink: "https://buy.stripe.com/test_field_light",
  },
];
