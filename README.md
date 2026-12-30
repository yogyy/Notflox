# Notflox

An open-source movie, TV, and anime discovery app powered by [TMDB](https://www.themoviedb.org/). Browse trending titles, watch trailers, and keep a personal watchlist.

[![Live Demo](https://img.shields.io/badge/Live_Demo-notflox.vercel.app-red?style=flat-square)](https://notflox.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENCE)

![Notflox home page](./docs/screenshots/home.jpg)

## Features

- **Browse** — Netflix-style home banner with rows for trending, new releases, top picks, and popular titles; dedicated movie, TV, and anime sections.
- **Details** — poster, backdrop, tagline, overview, genres, rating, status, and studio for each title.
- **Trailers** — in-app YouTube trailer modal powered by `react-player`.
- **Discovery extras** — keywords, similar titles, paginated anime airing list, and search with a debounced, URL-synced query.
- **Authentication** — email + password, GitHub, and Google via [Better Auth](https://www.better-auth.com/).
- **Watchlist** — add or remove any movie/TV show from its detail page; signed-in users see their list on the profile page.
- **SEO & analytics** — per-page metadata, `sitemap.xml`, and Umami analytics.

| Title details | Profile & watchlist |
| --- | --- |
| ![Title details page](./docs/screenshots/detail.jpg) | ![Profile page with watchlist](./docs/screenshots/profile.jpg) |

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling & UI | Tailwind CSS, Base UI primitives, Swiper, Sonner |
| Client data & state | TanStack Query v5, Zustand, `nuqs` |
| API | Hono (mounted as a Next.js API catch-all), Zod validation |
| Auth | Better Auth + Drizzle adapter (email/password, GitHub, Google) |
| Database | PostgreSQL via Drizzle ORM (`postgres.js`) |
| External API | TMDB REST API v3 |
| Rate limiting | Upstash Redis + `@upstash/ratelimit` (module scaffolded, not wired yet) |
| Hosting | Vercel |

## Architecture

```mermaid
flowchart LR
  B[Browser] --> P[Next.js App Router]
  P -->|server + /api/tmdb| T[TMDB API]
  B -->|/api/auth/*<br/>/api/watchlist/*| H[Hono API]
  H --> A[Better Auth]
  H --> DB[(PostgreSQL<br/>Drizzle ORM)]
```

- **Pages** render with the App Router. Detail pages fetch TMDB data server-side (`src/lib/tmdb-server.ts`) and generate metadata with `generateMetadata`; client sections fetch through the `/api/tmdb` route handler with TanStack Query.
- **API** lives in a single Hono app (`src/lib/server/routes`) exposed through `src/app/api/[[...route]]/route.ts`, alongside `/api/myip` and `/api/tmdb/[...path]` route handlers.
  - `/api/auth/*` is delegated to Better Auth.
  - `/api/watchlist/*` is session-protected; `GET` lists a user's watchlist, `GET /:type/:id` checks membership, `POST /:type/:id` toggles the row (the unique constraint `unique_watchlist` on `(media_type, show_id, user_id)` makes the toggle idempotent).
  - Request params and bodies are validated with `@hono/zod-validator` + Zod schemas (`src/lib/server/schema.ts`).
- **Data** is PostgreSQL via Drizzle: auth tables from Better Auth plus `notflox_watchlist`, with migrations in `drizzle/`.
- **Auth** uses Better Auth with its Drizzle adapter (`src/lib/auth.ts`); the browser client lives in `src/lib/auth-client.ts`.

## Getting started

### Prerequisites

- Node.js 20+ and npm
- A PostgreSQL database (local, Supabase, Neon, …)
- A TMDB v4 **Read Access Token** from [themoviedb.org](https://developer.themoviedb.org/docs/getting-started)
- Optional: GitHub / Google OAuth apps, Umami, Upstash Redis

### Setup

```bash
git clone https://github.com/yogyy/Notflox.git
cd notflox
cp .env.example .env
# fill in the values in .env (see the table below)
npm install
npx drizzle-kit migrate   # apply migrations in ./drizzle
npm run dev               # http://localhost:3000
```

Create an account from the login page ("First time using Notflox?" → Sign Up), or use either OAuth provider.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | yes | Better Auth secret for signing/encrypting sessions |
| `BETTER_AUTH_URL` | yes | Public base URL of the app (`http://localhost:3000` locally) |
| `NEXT_PUBLIC_TURNSTILE_KEY` | yes | Cloudflare Turnstile site key shown on email/password sign-in and sign-up |
| `TURNSTILE_SECRET` | yes | Server-only Turnstile secret used to verify email/password auth tokens |
| `TMDB_ACCESS_TOKEN` | yes | Server-only TMDB v4 read access token used by `/api/tmdb` |
| `GITHUB_ID` / `GITHUB_SECRET` | no | GitHub OAuth login |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | no | Google OAuth login |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | no | Umami analytics website id |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | no | Upstash Redis for the scaffolded rate limiter |

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Typecheck + Next.js ESLint config |

## Project structure

```text
.
├── src/
│   ├── components/        # UI primitives, layouts, auth forms, loaders, icons
│   ├── db/                # Drizzle client + schema (auth, watchlist)
│   ├── hooks/             # React Query wrapper, debounce
│   ├── lib/
│   │   ├── server/        # Hono app, routes, middleware, Zod schemas
│   │   ├── auth.ts        # Better Auth server config
│   │   ├── auth-client.ts # Better Auth browser client
│   │   └── utils.ts       # cn(), TMDB fetcher, formatting helpers
│   ├── app/               # App Router pages, layouts, and API route handlers
│   ├── styles/
│   └── utils/request.ts   # TMDB endpoint catalog
├── constants/             # Image/TMDB config, genres, static data
├── drizzle/               # SQL migrations + journal
├── docs/                  # Screenshots and contributor/agent docs
└── types/                 # TMDB response types
```

## Known limitations & roadmap

This project is actively being modernized. Tracked work lives in [GitHub Issues](https://github.com/yogyy/Notflox/issues):

- [ ] Move TMDB fetching server-side and stop shipping the TMDB token to the browser ([#13](https://github.com/yogyy/Notflox/issues/13))
- [ ] Validate sessions server-side instead of cookie-presence-only middleware ([#14](https://github.com/yogyy/Notflox/issues/14))
- [ ] Upgrade dependencies (Next.js 16, React 19, Tailwind CSS 4, TanStack Query 5, Zod 4, ESLint flat config) ([#16](https://github.com/yogyy/Notflox/issues/16))
- [ ] Migrate to the App Router (Server Components, streaming, server-side data fetching) ([#17](https://github.com/yogyy/Notflox/issues/17))
- [ ] Add tests (Vitest + Playwright) and CI ([#18](https://github.com/yogyy/Notflox/issues/18), [#12](https://github.com/yogyy/Notflox/issues/12))
- [ ] Wire the scaffolded Upstash rate limiter into the public API routes
- [ ] Clean up watchlist API error handling and debug logging ([#15](https://github.com/yogyy/Notflox/issues/15))

## License

[MIT](./LICENCE)
