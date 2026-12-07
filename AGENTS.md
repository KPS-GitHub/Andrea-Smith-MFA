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




## General Dev Phases, Prompts, and Advice
 Git Branch Workflow

 Branch naming convention: phase-<N>-<short-name>
 Merge command after each: git add -A && git
 commit -m "<description>" && git checkout main
 && git merge phase-<N>-<short-name> && git
 branch -d phase-<N>-<short-name>

 ────────────────────────────────────────────────

 Phase 0 — Foundation



 Prompt 1: Project config files
 Create root-level config files: package.json
 (scripts: dev/build/start/lint; deps: next@14,
 react, typescript, tailwindcss, postcss,
 @sanity/client, @sanity/image-url, resend, zod),
 next.config.ts (image domains for Sanity/Stripe,
 rewrites for /studio), tsconfig.json (@/*
 alias), tailwind.config.ts (Cormorant Garamond +
 Inter fonts, color tokens from AGENTS.md style
 guide), postcss.config.mjs. Read AGENTS.md for
 full style guide.

 Then run:
 git checkout -b phase-1-scaffolding
 git add -A && git commit -m "Add project config:
 package.json, next.config.js, tsconfig.json,
 tailwind.config.ts, postcss.config.mjs"
 git checkout main && git merge
 phase-1-scaffolding && git branch -d
 phase-1-scaffolding



 Prompt 2: Root layout + global CSS
 Create app/layout.tsx (Cormorant Garamond +
 Inter via next/font/google, metadata, warm
 off-white bg) and app/globals.css (Tailwind
 directives, CSS custom properties from AGENTS.md
 style tokens, base reset). Read AGENTS.md.

 Then run:
 git checkout -b phase-2-layout
 git add -A && git commit -m "Add root layout and
 global styles"
 git checkout main && git merge phase-2-layout &&
 git branch -d phase-2-layout

 ────────────────────────────────────────────────

 Phase 1 — Data Layer



 Prompt 3: Sanity client + types + seed data
 Create lib/sanity.ts (typed client, imageUrl
 helper, Artwork interface), lib/sanityQueries.ts
 (GROQ queries: getAll, getFeatured, getBySlug,
 getByCategory), gallery/artworks.ts (10 mock
 artworks). Read AGENTS.md.

 Then run:
 git checkout -b phase-3-data
 git add -A && git commit -m "Add Sanity client,
 queries, and seed data"
 git checkout main && git merge phase-3-data &&
 git branch -d phase-3-data

 ────────────────────────────────────────────────

 Phase 2 — Components



 Prompt 4: Header
 Create components/Header.tsx (4 nav items:
 Selected Works, Available/Shop, About & Process,
 Contact; serif logo; mobile hamburger drawer;
 sticky; warm bg). Read AGENTS.md.

 Then run:
 git checkout -b phase-4a-header
 git add -A && git commit -m "Add Header
 component"
 git checkout main && git merge phase-4a-header
 && git branch -d phase-4a-header



 Prompt 5: GalleryGrid + GalleryItem
 Create components/GalleryGrid.tsx (responsive
 grid, generous gaps) and
 components/GalleryItem.tsx (thumbnail, hover
 title, lazy-loaded, scale transition, click
 opens DetailPanel). Read AGENTS.md.

 Then run:
 git checkout -b phase-4b-gallery
 git add -A && git commit -m "Add GalleryGrid and
 GalleryItem components"
 git checkout main && git merge phase-4b-gallery
 && git branch -d phase-4b-gallery



 Prompt 6: DetailPanel
 Create components/DetailPanel.tsx (full-screen
 overlay, high-res image, metadata, Purchase
 links to Stripe, Inquire opens mailto,
 Escape/backdrop close, fade animation). Read
 AGENTS.md.

 Then run:
 git checkout -b phase-4c-detail
 git add -A && git commit -m "Add DetailPanel
 component"
 git checkout main && git merge phase-4c-detail
 && git branch -d phase-4c-detail



 Prompt 7: Footer
 Create components/Footer.tsx (copyright, social
 links, Contact CTA, minimal styling). Read
 AGENTS.md.

 Then run:
 git checkout -b phase-4d-footer
 git add -A && git commit -m "Add Footer
 component"
 git checkout main && git merge phase-4d-footer
 && git branch -d phase-4d-footer

 ────────────────────────────────────────────────

 Phase 3 — Pages



 Prompt 8: Home page
 Create app/page.tsx (Header, hero section with
 artist name/tagline, Featured Works grid,
 scroll-to-gallery anchor). Read AGENTS.md.

 Then run:
 git checkout -b phase-5a-home
 git add -A && git commit -m "Add home page"
 git checkout main && git merge phase-5a-home &&
 git branch -d phase-5a-home



 Prompt 9: Gallery index
 Create app/gallery/page.tsx (Header, page title,
 category filter tabs, GalleryGrid with
 seed/Sanity data, empty state). Read AGENTS.md.

 Then run:
 git checkout -b phase-5b-gallery
 git add -A && git commit -m "Add gallery index
 page"
 git checkout main && git merge phase-5b-gallery
 && git branch -d phase-5b-gallery



 Prompt 10: Artwork detail + not-found
 Create app/gallery/[id]/page.tsx (fetch by slug,
 DetailPanel, Back to Gallery link, loading
 state) and app/gallery/[id]/not-found.tsx (clean
 404 with gallery link). Read AGENTS.md.

 Then run:
 git checkout -b phase-5c-detail-page
 git add -A && git commit -m "Add artwork detail
 and not-found pages"
 git checkout main && git merge
 phase-5c-detail-page && git branch -d
 phase-5c-detail-page

 ────────────────────────────────────────────────

 Phase 4 — Server Features



 Prompt 11: Contact API + modal
 Create app/api/contact/route.ts (POST handler,
 Zod validation, Resend email) and
 components/ContactModal.tsx. Read AGENTS.md.

 Then run:
 git checkout -b phase-6a-contact
 git add -A && git commit -m "Add contact API
 route and modal"
 git checkout main && git merge phase-6a-contact
 && git branch -d phase-6a-contact



 Prompt 12: Sanity Studio
 Set up studio/ with sanity.config.ts,
 package.json, artwork schema (title, slug,
 description, year, medium, dimensions, price,
 available, image, category, featured,
 stripeLink), and deployment docs. Read
 AGENTS.md.

 Then run:
 git checkout -b phase-6b-studio
 git add -A && git commit -m "Add Sanity Studio
 setup"
 git checkout main && git merge phase-6b-studio
 && git branch -d phase-6b-studio

 ────────────────────────────────────────────────

 Phase 5 — Polish



 Prompt 13: SEO + accessibility
 Add dynamic metadata per page, JSON-LD
 structured data, sitemap.ts, robots.txt, focus
 rings, prefers-reduced-motion support, keyboard
 navigation, alt text on all images. Read
 AGENTS.md.

 Then run:
 git checkout -b phase-7a-seo-a11y
 git add -A && git commit -m "Add SEO, structured
 data, and accessibility"
 git checkout main && git merge phase-7a-seo-a11y
 && git branch -d phase-7a-seo-a11y



 Prompt 14: README
 Write comprehensive README.md (setup
 instructions, env vars, CMS workflow, Vercel
 deploy steps, Stripe setup notes). Read
 AGENTS.md.

 Then run:
 git checkout -b phase-7b-readme
 git add -A && git commit -m "Add comprehensive
 README"
 git checkout main && git merge phase-7b-readme
 && git branch -d phase-7b-readme

 ────────────────────────────────────────────────

 Using Pi — Quick Reference

 - Continue same conversation: just type your
   next prompt. Pi keeps the session alive
   automatically.
 - Start fresh session: /new
 - Resume a past session: /resume or pi
   --continue
 - See current session info: /session
 - Compact (summarize old messages): /compact
   (run if conversation gets long)
 - Include a file in a prompt: type @ then the
   filename
 - Run a git command: !git status (output
   included in conversation)
 - Stop mid-task: Escape key
 - What the AI needs: just the prompt text. Pi
   reads AGENTS.md automatically for project
   context. No need to re-paste the style guide
   or project brief.

 ────────────────────────────────────────────────

 Notes

 - Each prompt tells the AI to read AGENTS.md for
   full context (project brief + complete style
   guide)
 - The AI will infer technical values (spacing
   scale, exact font sizes, border radius, etc.)
   from the style guide in AGENTS.md
 - If Pi makes a mistake, say "undo that" or
   "revert to the last commit" and it will fix it
 - Verify branches with !git log --oneline after
   each merge