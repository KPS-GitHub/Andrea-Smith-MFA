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

## Style Guide

### Design Direction
For a single artist painting pastel landscapes with cool blue-green foundations and warm yellow, orange, and red accents, the site should act like a quiet, sun-lit gallery room. The goal is to let those subtle warm accents pop without competing against bright UI elements.

### Color Tokens
| Token | Hex | Usage |
|---|---|---|
| `--bg-primary` | `#FAF8F5` | Page background (warm off-white, paper-like) |
| `--bg-secondary` | `#F4F1EA` | Card / panel backgrounds |
| `--bg-tertiary` | `#EDE9E3` | Subtle dividers, inactive states |
| `--text-primary` | `#2B2D2F` | Body text, headings (warm charcoal) |
| `--text-secondary` | `#5A5F63` | Metadata, labels, secondary text |
| `--text-tertiary` | `#8C9196` | Placeholders, disabled |
| `--text-inverse` | `#FAF8F5` | Text on dark backgrounds |
| `--accent-primary` | `#3E5C58` | Links, active states, primary buttons |
| `--accent-hover` | `#C86D51` | Hover states (warm terracotta) |
| `--accent-active` | `#2E4A46` | Focus / pressed states |
| `--border-default` | `#E2DED6` | Subtle borders |
| `--border-strong` | `#C8C4BC` | Stronger borders |
| `--overlay-bg` | `rgba(43, 45, 47, 0.6)` | Modal / panel backdrop |
| `--success` | `#4A7C59` | Availability indicators |
| `--sold` | `#8C7A6B` | Sold / unavailable indicator |

### Typography
| Element | Font | Size (mobile → tablet → desktop) | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| Artist name / hero | Cormorant Garamond | 36px → 48px → 64px | 500 | 1.1 | -0.02em |
| H1 (page titles) | Cormorant Garamond | 28px → 36px → 48px | 600 | 1.2 | -0.01em |
| H2 (section / series) | Cormorant Garamond | 22px → 28px → 36px | 500 | 1.3 | 0em |
| H3 (artwork titles) | Cormorant Garamond | 18px → 22px → 28px | 500 | 1.35 | 0em |
| Body text | Inter | 15px → 16px → 16px | 400 | 1.6 | 0em |
| Metadata (dimensions, year) | Inter | 12px → 13px → 14px | 400 | 1.5 | 0.02em |
| Nav links | Inter | 13px → 14px → 14px | 500 | 1 | 0.04em |
| Button text | Inter | 13px → 14px → 14px | 500 | 1 | 0.06em |
| Small / caption | Inter | 11px → 12px → 12px | 400 | 1.4 | 0.04em |

### Spacing Scale
| Token | Value | Usage |
|---|---|---|
| `--space-1` | 4px | Tight spacing (icon margins, tag gaps) |
| `--space-2` | 8px | Small spacing (list items, padding) |
| `--space-3` | 12px | Default padding |
| `--space-4` | 16px | Component padding, gaps |
| `--space-5` | 24px | Section padding |
| `--space-6` | 32px | Component gaps |
| `--space-7` | 40px | Section margins |
| `--space-8` | 48px | Large gaps |
| `--space-9` | 64px | Section / hero spacing |
| `--space-10` | 80px | Hero / hero-to-grid spacing |
| `--space-11` | 96px | Max section spacing |
| `--space-12` | 128px | Max container margin |

### Layout & Grid
| Breakpoint | Min-width | Content max-width | Gallery columns |
|---|---|---|---|
| Mobile | 0px | 100% (16px side padding) | 1 col |
| Tablet | 768px | 720px (32px side padding) | 2 cols |
| Desktop | 1024px | 1024px (48px side padding) | 3 cols |
| Wide | 1280px | 1280px (64px side padding) | 4 cols |

### Border Radius
| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | 4px | Tags, small badges |
| `--radius-md` | 8px | Cards, buttons |
| `--radius-lg` | 12px | Panels, overlays |
| `--radius-xl` | 16px | Hero sections |
| `--radius-full` | 9999px | Avatars, pills |

### Shadows
| Token | Value | Usage |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(43,45,47,0.06)` | Card hover lift |
| `--shadow-md` | `0 4px 12px rgba(43,45,47,0.08)` | Card default |
| `--shadow-lg` | `0 8px 24px rgba(43,45,47,0.12)` | Modal / detail panel |
| `--shadow-focus` | `0 0 0 2px var(--bg-primary), 0 0 0 4px var(--accent-primary)` | Focus rings |

### Transitions
| Property | Duration | Easing |
|---|---|---|
| Hover scale | 200ms | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| Hover color | 150ms | `ease-out` |
| Fade in / out | 300ms | `ease-in-out` |
| Slide panel | 350ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Grid item reveal | 400ms | `ease-out` |

### Focus Rings
- Default: `outline: 2px solid var(--accent-primary); outline-offset: 2px;`
- Visible focus for keyboard nav; hidden focus for mouse (using `:focus-visible`)

### Animation: prefers-reduced-motion
- Disable all hover scale animations
- Reduce fade durations to 100ms
- Disable slide panel animation (instant show/hide)
- Keep fade transitions for modal backdrop

### Image Behavior
- Gallery tiles: object-fit cover, 4:5 portrait ratio (tall, like a painting)
- Detail panel: object-fit contain, max 85vh height, background `--bg-secondary`
- Hover on gallery tile: subtle `scale(1.02)` with shadow transition
- Lazy load: `loading="lazy"`, `placeholder="blur"` with `--bg-tertiary` blur

### Navigation
- 4 items: **Selected Works** (home), **Available / Shop**, **About & Process**, **Contact**
- Sticky header, `--bg-primary` background, `border-bottom: 1px solid var(--border-default)`
- Active link: `--accent-primary` color, `border-bottom: 2px solid var(--accent-primary)`
- Hover link: `--accent-hover` color
- Mobile: hamburger → slide-in drawer from right, `--overlay-bg` backdrop

### Footer
- `--bg-primary` background, `--text-secondary` text
- 3-column layout on desktop (logo, links, contact), stacked on mobile
- Subtle top border `1px solid var(--border-default)`

## Constraints & Preferences
- Artist must be able to manage content without coding
- Performance is important — lazy-load images, optimize assets
- SEO-friendly (metadata, Open Graph, structured data)
- Accessible (WCAG contrast, keyboard navigation)
- No complex cart system — per-artwork checkout is sufficient
