# Architecture

## Project goals

This repository is the foundation for Yash Mishra's personal professional portfolio. The initial release will establish a polished, accessible public presence before the complete portfolio is developed.

## Current architectural decisions

- The Next.js App Router is used for routing and server-rendered application structure.
- Cache Components and Partial Prefetching are enabled in the verified Next.js configuration.
- Tailwind CSS is used for styling, with its Turbopack integration preserved.
- TypeScript strict mode and the `@/*` import alias are enabled.
- Server Components are preferred because they avoid unnecessary client JavaScript.
- Client Components should be introduced only for genuine browser interactivity.
- Static professional content should be typed and kept close to the feature that uses it.
- Placeholder and final portfolio sections should not introduce empty components or speculative abstractions.

## Styling and presentation

Tailwind CSS is the baseline styling approach. Global CSS should remain limited to framework setup and genuinely shared foundations until a design system is required.

The eventual portfolio will use a minimal, accessible, dark professional visual direction. Final design decisions, typography and design tokens will be approved before implementation.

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

Future implementation should use the Next.js Metadata API, semantic HTML, canonical URLs, social metadata, structured data, sitemap and robots configuration. Search-engine identity and structured data must remain accurate and must not make unsupported professional claims.

Accessibility is a baseline requirement: semantic structure, keyboard navigation, visible focus states, sufficient contrast and reduced-motion support should be considered for every interaction.

## Performance

Performance should be protected through server-first rendering, minimal JavaScript, appropriate asset optimization and Core Web Vitals-conscious implementation. Animations and client libraries should be added only when they provide clear value.

## Deferred decisions

The following are intentionally deferred:

- Final typography and visual design system.
- Comprehensive SEO and structured data.
- A blog or CMS.
- Database and authentication infrastructure.
- API routes or backend services not required by the portfolio itself.
- Animation libraries and component libraries.
- Analytics, email services and other third-party integrations.
- Python, FastAPI and AWS systems for future independent projects.

## Engineering principle

Prefer the smallest maintainable implementation that satisfies a real requirement. Do not create abstractions, directories or dependencies merely to anticipate future work.
