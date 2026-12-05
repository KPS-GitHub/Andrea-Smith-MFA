# Development Guide

## Architecture Overview

This is a Next.js 14+ App Router application for a fine art portfolio and inquiry platform. The site showcases pastel landscape paintings while providing a lightweight inquiry and purchasing flow for collectors.

The architecture follows a **data-first, component-driven** approach:

```
Data Layer (Sanity / seed) → Query Layer (GROQ) → UI Layer (Components) → Pages
```

The data layer is abstracted behind a query module, allowing the site to swap between the live Sanity CMS and local seed data without touching UI components. This decoupling means the gallery grid, detail views, and home page all work with the same `Artwork` interface regardless of source.

## Technology Choices

### Next.js App Router
The App Router was chosen over the Pages Router for its server-side rendering capabilities, streaming, and nested layout system. The folder-based routing maps directly to the site's information architecture (home → gallery → artwork detail), making navigation predictable and SEO-friendly.

### Sanity.io (CMS)
Sanity was selected over Strapi or Contentful for three reasons:
1. **Structured content with flexible media** — the image field supports hotspot cropping (essential for showing detail in paintings), and custom schemas map cleanly to the artwork data model
2. **Real-time preview** — the artist can publish changes and see them live before they go public
3. **No database to manage** — as a serverless project, Sanity eliminates infrastructure overhead

The Sanity client is initialized once in `lib/sanity.ts` and exported as a typed instance. All queries live in `lib/sanityQueries.ts` as GROQ strings, which keeps the data layer testable and easy to audit.

### Stripe Payment Links
Rather than building a cart or checkout flow, each artwork stores a Stripe Payment Link URL. This is a deliberate trade-off: the site prioritizes simplicity and the artist's ability to manage inventory over a full e-commerce experience. The trade-off is that pricing changes require updating the link in the CMS rather than Stripe's dashboard alone.

### Resend (Email)
Contact form submissions use Resend via a Next.js API route. This is a serverless email solution that avoids SMTP configuration and third-party transactional email services. The trade-off is that email deliverability depends on Resend's infrastructure, and the artist must configure their sending domain for verification.

## Component Structure

### Design System Approach
The styling uses Tailwind CSS with a custom configuration that maps directly to the style guide. Colors, spacing, typography, and shadows are defined as CSS custom properties in `globals.css` and referenced throughout components via Tailwind's `var()` syntax. This means the style guide is the single source of truth — change a token in one place and it propagates everywhere.

### Component Philosophy
- **Primitives over abstractions** — components are built with standard HTML elements and Tailwind utilities rather than a component library. This keeps the bundle small and the code readable.
- **Composition over configuration** — `GalleryGrid` accepts an `artworks` array and renders `GalleryItem` tiles. It doesn't know about data fetching. This makes each component independently testable.
- **Server components by default** — pages fetch data directly. Components are client-side only when they need interactivity (DetailPanel's close behavior, Header's mobile drawer).

### Key Components

| Component | Responsibility | Client/Server |
|---|---|---|
| `Header` | Navigation, mobile drawer, active state | Client (needs interactivity) |
| `GalleryGrid` | Responsive grid layout, column management | Server (static rendering) |
| `GalleryItem` | Thumbnail display, hover state, click handler | Server (static rendering) |
| `DetailPanel` | Artwork details, purchase/inquiry actions, close behavior | Client (modal overlay) |
| `Footer` | Links, social, contact CTA | Server (static rendering) |

## Data Flow

### Artwork Data Model
```typescript
interface Artwork {
  title: string;
  slug: string;
  description: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  available: boolean;
  image: SanityImageAsset;
  category: string;
  featured: boolean;
  stripeLink: string;
}
```

### Query Strategy
- `getAllArtworks()` — used by the gallery index page, ordered by year descending
- `getFeaturedArtworks()` — used by the home page, filters `featured: true`
- `getArtworkBySlug(slug)` — used by the detail page, single document fetch
- `getArtworksByCategory(category)` — used by the gallery filter tabs

All queries use `@sanity/image-url` for optimized image URLs. The `imageUrl()` helper wraps `urlFor()` and provides sensible defaults (format, quality, cache-busting).

### Seed Data
The `gallery/artworks.ts` file provides 10 mock artworks for development. Each entry uses placeholder image paths (`/images/placeholder-*.jpg`). In production, these are replaced by Sanity documents. The seed data is intentionally minimal — it exists only to unblock UI development before the CMS is configured.

## Styling System

### Color Tokens
The palette is built around a warm off-white canvas (`#FAF8F5`) that mirrors archival pastel paper. Text uses warm charcoal (`#2B2D2F`) instead of pure black to reduce glare. Accents are desaturated (sage/teal `#3E5C58`) to avoid competing with the warm tones in the paintings. Terracotta (`#C86D51`) is reserved exclusively for hover states.

### Typography
- **Headings:** Cormorant Garamond (serif) — evokes fine-art monograph aesthetics
- **Body/Metadata:** Inter (sans-serif) — clean, understated, highly legible at small sizes
- Font loading uses `next/font/google` with `display: swap` to prevent flash of invisible text

### Spacing & Layout
A 12-token spacing scale (4px to 128px) provides consistent rhythm. The gallery grid uses CSS columns with 4 breakpoints (mobile → tablet → desktop → wide) controlling column count and content width. The generous whitespace between tiles is intentional — it lets each painting breathe, following the reference to painter Francesco Campese's use of margin.

### Responsive Behavior
- Mobile: single column, full-width images, hamburger navigation
- Tablet: two columns, side padding increases
- Desktop: three columns, content max-width 1024px
- Wide: four columns, content max-width 1280px

## Performance Considerations

- **Lazy loading:** All gallery images use `loading="lazy"` and `placeholder="blur"` with a warm-gray blur hash
- **Image optimization:** Next.js `Image` component handles format conversion (WebP/AVIF), sizing, and caching
- **Font optimization:** `next/font/google` self-hosts fonts, eliminating third-party requests
- **Bundle size:** No heavy UI library — components are built from primitives, keeping the client bundle minimal
- **Server rendering:** Pages are statically generated at build time (SSG). Gallery and detail pages use `generateStaticParams` for ISR when connected to Sanity

## Accessibility

- **Focus management:** Visible focus rings on all interactive elements, hidden for mouse users (`:focus-visible`)
- **Keyboard navigation:** DetailPanel closes on Escape, gallery tiles are keyboard-focusable, modal traps focus
- **Reduced motion:** `prefers-reduced-motion` disables hover animations and reduces transition durations
- **Semantic HTML:** Proper heading hierarchy, `alt` text on all images, `aria-labels` on icon-only buttons
- **Color contrast:** All text/background combinations meet WCAG AA (4.5:1 for body, 3:1 for large text)

## Deployment

### Vercel
The primary deployment target. Automatic builds on push to main, environment variables configured in the Vercel dashboard, and preview deployments on every pull request.

### Environment Variables
| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project identifier | Yes (production) |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | Yes (production) |
| `SANITY_TOKEN` | Write token for Sanity API | Yes (production) |
| `RESEND_API_KEY` | Resend email API key | Yes (production) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe frontend key | Optional (if using Stripe Elements) |

### Build Process
1. `next build` generates static pages and API routes
2. Images are optimized on-demand at build time
3. Sanity queries are resolved during build (static generation)
4. Output is deployed to Vercel's edge network

## Future Improvements

### Short-term
- **Image comparison tool** — "in-room" vs. framed view toggle for the detail page
- **Series/grouping** — organize works into collections (e.g., "Coastal Horizons," "Autumn Light")
- **Artist statement page** — dedicated `/about` page with studio photo and process description
- **Print-on-demand integration** — link to a print fulfillment service for available reproductions

### Medium-term
- **Full Stripe integration** — replace Payment Links with Stripe Checkout for a native checkout experience
- **CMS image optimization** — configure Sanity's image transformation pipeline for responsive serving
- **Analytics** — add Vercel Analytics or Plausible to track visitor engagement with artwork
- **Newsletter integration** — Mailchimp or Resend subscribe form for collector updates

### Long-term
- **Multi-language support** — i18n for international collectors
- **Artist blog** — Sanity-managed blog for process notes and exhibition updates
- **Commission inquiry form** — structured form for custom work requests
