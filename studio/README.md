# Andrea Smith — Gallery CMS (Sanity Studio)

## Setup (one-time)

```bash
cd studio
npm install
```

## Development

```bash
npm run dev
```

This starts the studio at `http://localhost:3333/studio`.

## Configuration

Before first use, create a `.env` file in the `studio/` directory:

```env
SANITY_STUDIO_PROJECT_ID=your-project-id
SANITY_STUDIO_DATASET=production
```

You can find your project ID at https://sanity.io/manage — it looks like `xxxxxxxxxxxx`.

## Deploying to Sanity Cloud

```bash
npm run deploy
```

This deploys the studio to `https://andrea-smith-mfa.sanity.studio`.

## Connecting to the Next.js App

The Next.js app reads from the same project/dataset. Set these env vars in your Next.js deployment:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_TOKEN=your-read-token
```

Generate a read token at https://sanity.io/manage → your project → API → Tokens.

## Artist Workflow

1. **Log in** at the deployed studio URL
2. **Add a new artwork**: Click "New Document" → fill in title, description, upload image
3. **Set price & availability**: Use the "Price (USD)" and "Available for Purchase" fields
4. **Add Stripe link** (optional): Paste the Stripe Payment Link URL
5. **Mark as featured** (optional): Toggle "Featured on Homepage" for home page display
6. **Publish**: Click "Publish" — changes appear live on the site

## Schema Reference

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | Yes | Artwork title |
| `slug` | slug | Yes | Auto-generated from title |
| `description` | text | No | Artwork description |
| `year` | number | Yes | Year created |
| `medium` | string | No | e.g. "Pastel on paper" |
| `dimensions` | string | No | e.g. "24 × 36 in" |
| `price` | number | Yes | Price in USD |
| `available` | boolean | Yes | Available for purchase |
| `image` | image | Yes | Hero image (hotspot enabled) |
| `category` | string | No | Landscape, Seascape, Mountain, Abstract, Other |
| `featured` | boolean | No | Show on homepage |
| `stripeLink` | url | No | Stripe Payment Link |
| `order` | number | No | Display order (lower = first) |

## Troubleshooting

- **"Cannot read properties of undefined"** — Make sure `SANITY_STUDIO_PROJECT_ID` is set in `.env`
- **Images not loading** — Check that the Sanity project has the correct CORS settings
- **Deploy fails** — Run `npm run build` locally first to catch schema errors
