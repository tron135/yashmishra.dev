# yashmishra.dev

Personal professional portfolio for Yash Mishra, Senior Software Engineer in the United Kingdom.

## Project purpose

This repository establishes the technical foundation for a modern portfolio covering Yash's experience in frontend development, backend development, full-stack engineering, data analytics and data science.

The portfolio is under active development. During 2027, Yash's career objective is to transition towards an Applied AI Engineer role. The website should describe his experience and evolving expertise accurately without presenting him as an established AI Engineer.

## Current development status

The repository currently contains a Coming Soon page introducing Yash's professional identity while the complete portfolio is in development. A technical SEO foundation is implemented; full portfolio sections and page-specific SEO remain future work.

## Technology stack

- Node.js 24
- npm
- Next.js 16 App Router
- React 19
- TypeScript with strict mode
- Tailwind CSS 4
- ESLint 10
- Cache Components
- Partial Prefetching
- Git and GitHub
- Vercel Hobby hosting for future deployment
- Cloudflare DNS for the future production domain

## Prerequisites

- Node.js `24.24.0`, as specified in `.nvmrc`
- npm `11.21.3` or a compatible npm 11 release
- Git

## Local installation

Install the exact dependency versions from the lockfile:

```bash
npm ci
```

## Development commands

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Hydration warnings

Browser extensions or other browser-side tools can modify server-rendered HTML before React hydrates it, which may cause hydration warnings. Compare the server response with the live page and retry in an isolated browser profile with extensions disabled to help identify browser-specific modifications.

## Validation commands

Run ESLint:

```bash
npm run lint
```

Run strict TypeScript checking:

```bash
npm run typecheck
```

Create an optimized production build:

```bash
npm run build
```

Start the production build locally:

```bash
npm run start
```

## Project structure

```text
DESIGN_SYSTEM.md
src/
  app/
    apple-icon.tsx
    globals.css
    icon.svg
    layout.tsx
    opengraph-image.tsx
    page.tsx
    robots.ts
    sitemap.ts
    twitter-image.tsx
  components/
    action-link.tsx
    brand-mark.tsx
    container.tsx
    icons.tsx
    section-label.tsx
    structured-data.tsx
  lib/
    site-config.ts
    social-image.tsx
public/
```

The `src/app` directory follows the Next.js App Router convention. The design tokens and component conventions are documented in [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md). Content modules and utilities should be introduced only when an implementation requires them.

## SEO architecture

Public identity, canonical production URL, language, contact details and social profile URLs are centralized in `src/lib/site-config.ts`. The root layout uses the Next.js Metadata API for the exact homepage title and description, canonical URL, Open Graph and Twitter metadata, author/creator, and index/follow directives. The HTML language and browser theme colour are configured through the root layout's language attribute and native `Viewport` export.

The homepage renders a connected Schema.org `WebSite`, `ProfilePage` and `Person` JSON-LD graph through a server component. JSON-LD is safely serialized with less-than characters escaped. Native metadata routes expose `robots.txt` and a sitemap containing only the production homepage. The sitemap intentionally omits `lastModified` because a reliable page modification date is not maintained.

Branding assets use the native App Router conventions: a self-contained vector `src/app/icon.svg`, a generated 180 × 180 Apple touch icon, and generated 1200 × 630 Open Graph and Twitter images. These image routes use local source and do not fetch remote fonts or assets. Canonical links and production metadata always use `https://yashmishra.dev`; preview deployment indexing controls still need to be verified during deployment.

## Search engine launch checklist

After the production domain is live:

1. Verify the domain in Google Search Console using the actual DNS TXT record supplied by Google, then submit `https://yashmishra.dev/sitemap.xml`.
2. Inspect the canonical homepage URL in Search Console and request indexing when the production page is accessible.
3. Verify the site with Bing Webmaster Tools and submit the sitemap.
4. Validate the structured data and preview the Open Graph/Twitter sharing image.
5. Add `yashmishra.dev` to the approved LinkedIn and GitHub profiles.
6. Verify that preview deployments have suitable indexing controls and do not replace production canonical URLs.

No search engine accounts or DNS records have been configured by this project work. Indexing, ranking, rich-result eligibility and identity disambiguation are not guaranteed.

## Git workflow

- Keep `main` production-ready.
- Create a feature branch for each implementation phase or focused change.
- Use clear, meaningful commit messages.
- Run lint, type checking and a production build before merging.
- Do not commit generated build artifacts or local environment files.

## Environment variables and secrets

Do not commit credentials, API keys or private configuration. Local secrets should use environment-variable files ignored by Git.

Public variables must be intentionally named for browser exposure, while private server variables must remain server-only. Third-party services should not be introduced until a feature requires them.

## Planned deployment

The future production deployment may use Vercel Hobby hosting with the `yashmishra.dev` domain managed through Cloudflare DNS.

The website has not been publicly deployed. Deployment, DNS changes, domain verification, Google Search Console and Bing Webmaster Tools integrations are not currently claimed as operational.

## Future portfolio development

Planned portfolio sections include Home, About, Professional Experience, Technical Skills, Projects, AI Lab, Contact and Download CV.

Future independent project work may include a Sales Intelligence Prediction API, an enterprise knowledge assistant using RAG, an AI business workflow agent and an enterprise AI operations platform. Python, FastAPI and AWS may be introduced for those projects later, but they are not required for the initial website.
