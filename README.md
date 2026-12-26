# yashmishra.dev

Personal professional portfolio for Yash Mishra, Senior Software Engineer in the United Kingdom.

## Project purpose

This repository establishes the technical foundation for a modern portfolio covering Yash's experience in frontend development, backend development, full-stack engineering, data analytics and data science.

The portfolio is under active development. During 2027, Yash's career objective is to transition towards an Applied AI Engineer role. The website should describe his experience and evolving expertise accurately without presenting him as an established AI Engineer.

## Current development status

The repository currently contains a Coming Soon page introducing Yash's professional identity while the complete portfolio is in development. Full portfolio sections and comprehensive SEO implementation are not yet implemented.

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
    globals.css
    layout.tsx
    page.tsx
  components/
    action-link.tsx
    brand-mark.tsx
    container.tsx
    icons.tsx
    section-label.tsx
public/
```

The `src/app` directory follows the Next.js App Router convention. The design tokens and component conventions are documented in [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md). Content modules and utilities should be introduced only when an implementation requires them.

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

Deployment, DNS changes, domain verification, Google Search Console and Bing Webmaster Tools integrations are not currently claimed as operational.

## Future portfolio development

Planned portfolio sections include Home, About, Professional Experience, Technical Skills, Projects, AI Lab, Contact and Download CV.

Future independent project work may include a Sales Intelligence Prediction API, an enterprise knowledge assistant using RAG, an AI business workflow agent and an enterprise AI operations platform. Python, FastAPI and AWS may be introduced for those projects later, but they are not required for the initial website.
