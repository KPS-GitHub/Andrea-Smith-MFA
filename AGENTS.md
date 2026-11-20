# Andrea Smith — Artist Gallery Website

## Site Overview
A modern portfolio/gallery website for artist **Andrea Smith** showcasing her MFA artwork. Visitors can browse a scrollable gallery grid and click into individual artwork detail views. The site supports **contacting the artist** and **purchasing pieces or prints directly**.

## Tech Stack
- **Framework:** Next.js 14+ (App Router) — TypeScript
- **Styling:** Tailwind CSS
- **CMS:** Sanity.io — visual editor for the artist to upload/manage artwork
- **Hosting:** Vercel
- **Email:** Resend (contact form → email)
- **Payments:** Stripe Payment Links (per-artwork checkout)

## Architecture

```
app/
├── layout.tsx           # Root layout (fonts, metadata, Sanity provider)
├── page.tsx             # Home page — hero + featured works
├── globals.css          # Tailwind imports, custom properties
└── gallery/
    ├── page.tsx         # Gallery index — scrollable grid of artworks
    └── [id]/
        ├── page.tsx     # Artwork detail view
        └── not-found.tsx

components/
├── Header.tsx           # Navigation + logo
├── GalleryGrid.tsx      # Scrollable masonry/grid layout
├── GalleryItem.tsx      # Individual tile (image + title)
├── DetailPanel.tsx      # Artwork detail overlay/modal
└── Footer.tsx           # Footer + social/contact links

gallery/
└── artworks.ts          # Artwork metadata (later replaced by Sanity)

public/
└── images/              # Static assets (logo, favicons)

styles/
└── globals.css          # Additional custom styles
```

## CMS — Sanity.io

### Schema Design
```
document: artwork
├── title (string)
├── slug (slug field, auto-generated from title)
├── description (text)
├── year (number)
├── medium (string)
├── dimensions (string)
├── price (number)
├── available (boolean)
├── image (image field, with hotspot/cropping)
├── category (string: painting, sculpture, photography, etc.)
└── featured (boolean)
```

### Artist Workflow
1. Log into Sanity Studio (hosted at `/studio` or separate URL)
2. Click "New Document" → fill in title, description, upload image
3. Set price and availability
4. Publish → changes appear live on the site

### Sanity Setup Required
- Create project at sanity.io
- Install `@sanity/client` and `@sanity/image-url`
- Create a Next.js Studio (`sanity init`)
- Copy env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_TOKEN`

## Contact Flow
- Contact form in Footer or dedicated `/contact` page
- Uses **Resend** via Next.js Server Actions
- Sends email to artist's inbox
- No backend needed — handled serverless

## Payment Flow
- Each artwork detail page has a "Purchase" / "Inquire" button
- Links to **Stripe Payment Link** (pre-configured per artwork)
- Simple checkout — no cart needed
- Artist manages Stripe links in Sanity CMS (or via Stripe dashboard)
- Alternative: "Inquire about this piece" → sends email via Resend

## Git & Deployment
- Push to GitHub repo → connect to Vercel
- Vercel auto-deploys on push to main
- Environment variables set in Vercel dashboard
- Use `.env.local` for local development (never commit)

## Development Environment Variables
```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_TOKEN=

# Resend
RESEND_API_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

## Design Direction
- Clean, minimal aesthetic — let the artwork be the focus
- Neutral background (white or near-white)
- Elegant typography (serif for headings, sans-serif for body)
- Smooth transitions on gallery hover/detail views
- Mobile-first responsive design
- Subtle animations (fade-in, hover scale)

## Constraints & Preferences
- Artist must be able to manage content without coding
- Performance is important — lazy-load images, optimize assets
- SEO-friendly (metadata, Open Graph, structured data)
- Accessible (WCAG contrast, keyboard navigation)
- No complex cart system — per-artwork checkout is sufficient
