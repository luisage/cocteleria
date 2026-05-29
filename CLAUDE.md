# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack, outputs to .next/dev)
npm run build    # Production build (Turbopack by default)
npm run start    # Start production server
npm run lint     # Run ESLint (next build no longer lints automatically)
```

No test framework is configured.

## Architecture

This is a **Next.js 16** App Router project with React 19.2, TypeScript, and Tailwind CSS v4.

- `app/` — App Router root. `layout.tsx` is the root layout (Server Component). `page.tsx` files are route entry points.
- `app/globals.css` — Global styles. Uses Tailwind v4's `@import "tailwindcss"` syntax (not `@tailwind` directives). Theme tokens defined with `@theme inline`.
- `public/` — Static assets served from `/`.

All pages and layouts are **React Server Components by default**. Add `'use client'` only when you need state, event handlers, browser APIs, or lifecycle hooks. Push `'use client'` boundaries as deep in the tree as possible to minimize client bundle size.

## Next.js 16 Breaking Changes

This version has significant breaking changes from prior training data. Read `node_modules/next/dist/docs/` for authoritative API documentation.

**Async Request APIs** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` are now fully async. Synchronous access is removed:

```ts
// Correct in v16
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cookieStore = await cookies()
}
```

Run `npx next typegen` to generate `PageProps`/`LayoutProps`/`RouteContext` type helpers.

**`middleware` renamed to `proxy`** — Rename `middleware.ts` → `proxy.ts` and the exported function to `proxy`. The `edge` runtime is not supported in `proxy`; keep `middleware.ts` only if you need `edge`.

**Linting** — `next lint` is removed. Run `eslint` directly. ESLint config uses the flat config format (`eslint.config.mjs`).

**Caching APIs**
- `revalidateTag('tag')` now requires a second `cacheLife` profile argument: `revalidateTag('tag', 'max')`.
- `unstable_cacheLife` / `unstable_cacheTag` → import as `cacheLife` / `cacheTag` from `next/cache`.
- `experimental.dynamicIO` → renamed to top-level `cacheComponents: true` in `next.config.ts`.
- `experimental.ppr` is removed; use `cacheComponents: true` instead.

**Parallel Routes** — All parallel route slots require an explicit `default.js` file or builds will fail.

**Images**
- `images.domains` is deprecated; use `images.remotePatterns`.
- Local images with query strings require `images.localPatterns.search` config.
- Default `minimumCacheTTL` changed from 60s to 4 hours.

**Environment variables** — `serverRuntimeConfig` and `publicRuntimeConfig` are removed. Use `process.env` directly in Server Components; prefix client-accessible vars with `NEXT_PUBLIC_`.

**Turbopack** is now the default bundler for both `next dev` and `next build`. Use `--webpack` to opt out. Turbopack config is a top-level `turbopack` key in `next.config.ts` (not `experimental.turbopack`).

**Dev output directory** — `next dev` outputs to `.next/dev`; `next build` outputs to `.next`.

**Instant navigation** — For fast client-side navigations, Suspense alone is not enough. Export `unstable_instant` from the route. See `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.mdx`.
