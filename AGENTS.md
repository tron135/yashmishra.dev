<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# yashmishra.dev Engineering Rules

## Next.js implementation

- Read the relevant installed documentation under `node_modules/next/dist/docs/` before changing Next.js APIs, routing, caching, metadata or configuration.
- Preserve Cache Components and Partial Prefetching unless a separate approved change documents a necessary technical reason.
- Prefer App Router server components. Add a Client Component only when browser-side interaction is genuinely required.
- Follow current Next.js conventions and do not copy legacy App Router or Pages Router patterns.

## TypeScript and dependencies

- Keep strict TypeScript enabled.
- Do not suppress type errors or use `any` merely to make validation pass.
- Preserve the `@/*` alias for source imports.
- Avoid adding dependencies unless they solve a demonstrated requirement.
- Do not install, upgrade or remove dependencies without approval.

## Accessibility and performance

- Use semantic HTML and a logical heading hierarchy.
- Preserve keyboard navigation and visible focus indicators.
- Maintain accessible text, labels, contrast and alternative text.
- Include reduced-motion behavior wherever animation is introduced.
- Prefer static rendering, minimal client JavaScript, appropriately sized assets and Core Web Vitals-conscious implementation.
- Do not add excessive gradients, decorative effects or animation.

## SEO and professional accuracy

- Use accurate, natural professional terminology: Yash Mishra, Senior Software Engineer, United Kingdom, full-stack development, data science and applied AI.
- Do not describe Yash Mishra as an established AI Engineer or make unsupported career claims.
- SEO implementation must use the Next.js Metadata API and verified sameAs profile information.
- Canonical URLs, structured data, sitemap and robots rules must remain accurate and avoid unsupported claims.

## Security and secrets

- Never commit secrets, credentials or private environment files.
- Use environment variables for configuration and keep server-only values out of client components.
- Do not log sensitive values or expose private configuration through public metadata.

## Styling and architecture

- Use Tailwind CSS and keep shared styling purposeful and minimal.
- Introduce components, content modules or utilities only when a real implementation requires them.
- Avoid empty directories, speculative abstractions and premature architectural complexity.
- Keep the main website architecture extensible enough for progressive section and project additions.

## Validation and Git

- Run ESLint, strict TypeScript type checking and a production build before completing implementation work.
- Do not silently ignore compiler, lint or runtime warnings.
- Use meaningful Git commit messages.
- Keep the `main` branch production-ready.
- Use feature branches for subsequent development.
- Obtain explicit approval before committing, pushing, merging or deploying.
- Never modify Git remotes, branch state or deployment configuration unless explicitly requested.
