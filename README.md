<div align="center">

<a href="https://www.sharkdrivingschools.com">
  <img src="apps/web/public/images/og-image.png" alt="Shark Driving School: driving lessons in Manchester" width="720">
</a>

# Shark Driving School

**The website and booking system for [Shark Driving School](https://www.sharkdrivingschools.com), Manchester.**
Manual and automatic driving lessons across Greater Manchester (formerly *1-2 Drive*).

[![Deploy](https://github.com/usamajaved357/sharkDrivingSchool/actions/workflows/deploy.yml/badge.svg)](https://github.com/usamajaved357/sharkDrivingSchool/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-API-E36002?logo=hono&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-Pages%20%2B%20Workers%20%2B%20D1-F38020?logo=cloudflare&logoColor=white)

[**Live site**](https://www.sharkdrivingschools.com) · [Prices](https://www.sharkdrivingschools.com/prices/) · [Book a lesson](https://www.sharkdrivingschools.com/book/) · [Areas we cover](https://www.sharkdrivingschools.com/driving-lessons/)

</div>

---

## What it does

| | |
|---|---|
| 🏠 **Marketing site** | Fast, static pages that work on any phone, tablet or desktop: courses, prices, reviews, FAQ and the areas we cover. |
| 📍 **Area pages** | One page for each area we cover (`/driving-lessons/salford/`, `/driving-lessons/stockport/` …) with local postcodes, roads and FAQs, for local search. |
| 📝 **3-step enquiry form** | Lesson → availability → details. Checked in the browser and again on the server with the same rules. |
| 📧 **Instant notifications** | Each enquiry emails the school (and WhatsApp when enabled), plus a branded confirmation email to the learner if they gave an email address. |
| ⭐ **Google reviews** | Real reviews and pass photos, with an optional live feed of new reviews from the Google Business Profile. |
| 🔎 **SEO built in** | Page titles, canonical links, Open Graph, `DrivingSchool` / `FAQPage` / `Service` structured data, sitemap, robots.txt and IndexNow. |
| 🚀 **Automatic deploys** | Every push to `main` is checked, then deployed to Cloudflare. |

## Tech stack

- **Website:** [Astro 7](https://astro.build), TypeScript and plain CSS with design tokens. Static output, with small vanilla TS scripts for interactive parts.
- **API:** [Hono](https://hono.dev) and TypeScript. The same code runs on Node locally and on Cloudflare Workers in production.
- **Database:** Cloudflare D1 (SQLite) in production, in-memory locally.
- **Validation:** [Zod](https://zod.dev) schemas shared by the site and the API.
- **Email:** [Resend](https://resend.com). **WhatsApp:** Meta WhatsApp Cloud API (optional).
- **Hosting:** Cloudflare Pages (site) and Cloudflare Workers (API at `/api/*`).
- **Tests:** [Vitest](https://vitest.dev) for the API.

## Project structure

```text
.
├── apps/
│   ├── web/                   # The website (Astro)
│   │   ├── public/            # Images, icons, robots.txt
│   │   └── src/
│   │       ├── pages/         # /, /prices, /book, /driving-lessons/[slug], legal pages
│   │       ├── components/    # One folder per page, plus ui/ and layout/
│   │       ├── data/          # Prices, courses, areas, reviews, FAQs (all content lives here)
│   │       ├── config/        # Business details, navigation, SEO settings
│   │       ├── scripts/       # Small browser scripts (form, carousel, live reviews…)
│   │       └── styles/        # Design tokens and shared CSS
│   └── api/                   # The API (Hono)
│       ├── migrations/        # D1 database migrations
│       └── src/
│           ├── routes/        # HTTP only
│           ├── services/      # Business rules and notifications
│           └── repositories/  # Storage (D1 in production, memory in dev)
├── packages/
│   └── shared/                # Zod schemas, constants and types used by both apps
└── .github/workflows/         # Automatic deploy to Cloudflare
```

## Getting started

**You need:** Node.js 24 (see `.nvmrc`) and npm.

```bash
git clone https://github.com/usamajaved357/sharkDrivingSchool.git
cd sharkDrivingSchool
npm install
npm run dev
```

- Website: http://localhost:4321
- API: http://localhost:8787/api/health

Local development needs no accounts or keys. The API stores data in memory, and notifications print to the terminal instead of being sent.

To try real emails locally, copy `apps/api/.env.example` to `apps/api/.env` and fill in the values you need.

## Scripts

Run these from the repository root.

| Command | What it does |
|---|---|
| `npm run dev` | Start the website and API together |
| `npm run dev:web` / `npm run dev:api` | Start just one of them |
| `npm run dev:api:worker` | Run the API on the real Workers runtime with a local D1 database |
| `npm run typecheck` | Type-check every package |
| `npm test` | Run the API tests |
| `npm run build` | Build the website into `apps/web/dist` |
| `npm run db:migrate:local` / `db:migrate:remote` | Apply database migrations |

## API

All responses use one shape: `{ "ok": true, "data": … }` or `{ "ok": false, "error": { "code", "message", "fields?" } }`.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/enquiries` | Send a lesson enquiry (saved, then the school and learner are notified) |
| `POST` | `/api/contact` | General contact message |
| `GET` | `/api/coverage?postcode=M14` | Check whether a postcode is in the area we cover |
| `GET` | `/api/reviews` | Live Google rating and latest reviews (`null` when not set up) |

## Configuration

Settings for the API are environment variables (see `apps/api/.env.example`). In production, plain settings live in `apps/api/wrangler.toml`. Keys are stored as Cloudflare secrets (`npx wrangler secret put NAME`) and are never committed.

| Variable | Used for |
|---|---|
| `RESEND_API_KEY`, `FROM_EMAIL`, `NOTIFY_EMAIL`, `EMAIL_CUSTOMER` | Enquiry emails |
| `WHATSAPP_PROVIDER`, `WHATSAPP_TO`, `WHATSAPP_CLOUD_*` | WhatsApp alerts to the school (optional) |
| `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Live Google reviews (optional) |
| `ALLOWED_ORIGINS` | Sites allowed to call the API |

## Updating content

Content is kept apart from the page layout, so most changes are a single file edit:

| To change… | Edit |
|---|---|
| Phone, email, address, rating, navigation | `apps/web/src/config/site.ts` and `packages/shared/src/business.ts` |
| Prices and packages | `apps/web/src/data/pricing.ts` |
| Areas and area pages | `apps/web/src/data/areas.ts` and `apps/web/src/data/area-pages.ts` |
| Reviews and pass photos | `apps/web/src/data/reviews.ts` and `apps/web/src/data/passes.ts` |
| FAQs | `apps/web/src/data/faqs.ts` |
| Colours, fonts, spacing | `apps/web/src/styles/tokens.css` |

## Deployment

Pushing to `main` deploys automatically through [GitHub Actions](.github/workflows/deploy.yml):

1. **Check.** Type-check everything and run the tests. If this fails, nothing is deployed.
2. **API.** If `apps/api` or `packages/shared` changed, apply any new D1 migrations and deploy the Worker.
3. **Website.** If `apps/web` or `packages/shared` changed, build the site and deploy it to Cloudflare Pages.

To redeploy without a code change, use **Actions → Deploy → Run workflow**.

The workflow needs one repository secret, `CLOUDFLARE_API_TOKEN`. Create it as a Cloudflare API token using the *Edit Cloudflare Workers* template, plus **D1: Edit**.

## Contributing

- Use one file for each section, route or service. Split any component that grows past about 250 lines.
- Use only design tokens for colours, fonts and shadows. Don't hard-code new values.
- Define a request shape once, in `packages/shared`.
- Use real buttons, links, labels and fieldsets, and keep focus styles visible.
- Use British English in copy (colour, licence, centre).
- Write commits like `feat(web): …`, `fix(api): …`, `docs: …`.

Before opening a pull request, run `npm run typecheck`, `npm test` and `npm run build`.

---

<div align="center">

**Shark Driving School** · 9 Havers Road, Manchester M18 8UN · [07440 260063](tel:07440260063) · [sharkdrivingschools.com](https://www.sharkdrivingschools.com)

© Shark Driving School. All rights reserved.

</div>
