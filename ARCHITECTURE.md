# Architecture

## Project goals

This repository is the foundation for Yash Mishra's personal professional portfolio. The initial release will establish a polished, accessible public presence before the complete portfolio is developed.

## Current architectural decisions

- The Next.js App Router is used for routing and server-rendered application structure.
- Cache Components and Partial Prefetching are enabled in the verified Next.js configuration.
- Tailwind CSS is used for styling, with its Turbopack integration preserved.
- The approved dark visual identity is expressed through semantic CSS custom properties and Tailwind CSS 4 theme tokens documented in `DESIGN_SYSTEM.md`.
- TypeScript strict mode and the `@/*` import alias are enabled.
- Server Components are preferred because they avoid unnecessary client JavaScript.
- Client Components should be introduced only for genuine browser interactivity.
- Shared presentation primitives live under `src/components/` and remain server-rendered unless interaction requires otherwise.
- The Coming Soon page uses a shared inline SVG icon set, functional profile/contact links and static content to keep rendering deterministic.
- Ambient background treatment and entrance motion are CSS-only; entrance motion is enabled only when reduced motion is not requested.
- Static professional content should be typed and kept close to the feature that uses it.
- Placeholder and final portfolio sections should not introduce empty components or speculative abstractions.

## Styling and presentation

Tailwind CSS is the baseline styling approach. Global CSS contains the semantic palette, system font stacks, typography and layout tokens, accessible focus styling, decorative dot/glow background layers and reduced-motion-aware entrance motion. See `DESIGN_SYSTEM.md` for usage conventions.

## Progressive development

The application should grow by route and reusable feature only as sections are implemented:

- Home
- About
- Professional Experience
- Technical Skills
- Projects
- AI Lab
- Contact
- Download CV

Future AI projects may include separate APIs or applications built with Python, FastAPI and AWS. The portfolio should link to or describe those systems without coupling them into the website prematurely.

## SEO and accessibility

- `src/lib/site-config.ts` is the source for the public professional identity, production URL, locale, contact routes and verified social profiles.
- Root metadata uses the native Metadata API, with the canonical production URL, exact default title and description, Open Graph/Twitter fields, and explicit index/follow directives. The root `Viewport` export controls theme colour and dark colour scheme.
- The homepage's server-rendered JSON-LD graph connects `WebSite`, `ProfilePage` and `Person` using stable canonical identifiers. Dynamic or unsupported personal claims must not be added.
- `src/app/robots.ts` allows public crawling and references the sitemap. `src/app/sitemap.ts` lists only the current public homepage and avoids fabricated modification timestamps.
- Native file conventions generate the vector favicon, Apple touch icon and social images. The OG and Twitter images share a source renderer and are designed for static generation without remote assets.
- Future public routes should consume the central configuration, define their own canonical URL rather than inheriting the homepage canonical, add accurate route-specific metadata, and extend the sitemap only when the page is public.

SEO cannot guarantee indexing, rankings, rich-result eligibility or identity disambiguation. After deployment, verify Search Console with Google's supplied DNS TXT record, submit the sitemap, inspect/request indexing for the canonical homepage, verify and submit to Bing Webmaster Tools, validate structured data and social previews, add the domain to the approved profiles, and confirm preview deployment indexing controls. Do not claim these integrations are complete before verification.

Accessibility remains a baseline requirement: semantic structure, keyboard navigation, visible focus states, sufficient contrast and reduced-motion support should be considered for every interaction.

## Performance

Performance should be protected through server-first rendering, minimal JavaScript, appropriate asset optimization and Core Web Vitals-conscious implementation. Animations and client libraries should be added only when they provide clear value.

## Deferred decisions

The following are intentionally deferred:

- Detailed content and page layouts for future portfolio sections.
- Route-specific SEO for future portfolio pages and search engine account verification.
- A blog or CMS.
- Database and authentication infrastructure.
- API routes or backend services not required by the portfolio itself.
- Animation libraries and component libraries.
- Analytics, email services and other third-party integrations.
- Python, FastAPI and AWS systems for future independent projects.

## Engineering principle

Prefer the smallest maintainable implementation that satisfies a real requirement. Do not create abstractions, directories or dependencies merely to anticipate future work.
