# Design System

## Visual identity

The portfolio uses a minimal, dark-only identity: clear typography, deliberate spacing, fine borders and restrained cyan and indigo accents. Avoid decorative gradients, excessive effects, generic portfolio patterns and claims that overstate Yash's current role. The system supports an experienced software engineer's portfolio and an evolving interest in Applied AI.

## Colour tokens

Use Tailwind semantic utilities backed by the CSS custom properties in `src/app/globals.css`. Do not repeat palette hex values in components.

| Token utility | Value | Use |
| --- | --- | --- |
| `bg-background` / `text-foreground` | `#0B1120` / `#F1F5F9` | Main canvas and primary text |
| `bg-surface` | `#151E2E` | Secondary surfaces |
| `border-border` | `#243244` | Dividers and component boundaries |
| `text-secondary` | `#94A3B8` | Supporting text |
| `text-accent` | `#38BDF8` | Primary emphasis and focus |
| `text-accent-secondary` | `#818CF8` | Secondary emphasis |

The root declares `color-scheme: dark`; no light theme or theme switcher is provided.

## Typography

System font stacks avoid network font requests and keep rendering self-contained. Use `font-sans` for interface and body copy, and `font-mono` for technical labels. Tailwind text tokens establish these roles:

- `text-display` and `sm:text-display-large` for responsive display headings.
- `text-page-heading` for the primary role or page-level heading.
- `text-section-heading` for section emphasis.
- `text-body` for primary reading text.
- `text-supporting` for secondary content.
- `text-label` for compact labels.

Prefer the named sizes and comfortable line heights over arbitrary values. Keep letter spacing at its default.

## Spacing and layout

- `max-w-content` provides a 72rem content width.
- `px-gutter`, `sm:px-gutter-sm` and `lg:px-gutter-lg` provide responsive horizontal padding.
- `py-section` and `md:py-section-lg` establish section rhythm.
- Use Tailwind's mobile-first `sm`, `md`, `lg` and wider default breakpoints when the content requires them.
- Prefer flexible layouts and minimum heights; do not constrain pages to a fixed viewport height.
- `rounded-control`, `rounded-surface` and `shadow-subtle` are available for purposeful controls and framed content. Keep radii restrained and avoid unnecessary cards.

## Component conventions

Reusable server components live under `src/components/`. Current primitives are `Container`, `ActionLink`, `SectionLabel`, `BrandMark` and the shared inline SVG exports in `icons.tsx`.

- `Container` centralizes content width and responsive gutters.
- `ActionLink` renders a real anchor with a required destination and primary or secondary styling. Use a native button for actions that mutate local state or submit forms.
- `SectionLabel` presents concise section context.
- `BrandMark` renders the decorative `YM.` monogram; the page's heading supplies the accessible name.
- `icons.tsx` provides 18px outline interface icons and filled GitHub/LinkedIn brand silhouettes. Decorative SVGs are hidden from assistive technology; icon-only links provide accessible names on their anchors.

Keep component APIs strongly typed, semantic and small. Add client components only for real browser-side interaction. Do not create visible links without destinations or inert controls.

## Accessibility

- Use semantic landmarks and a logical heading order.
- Keep text and interactive states legible against their actual background; meet WCAG AA contrast for text and controls.
- Preserve keyboard access and the global visible `:focus-visible` outline.
- Give links descriptive text and use the correct native element for each action.
- Treat decorative elements, including the monogram, as hidden from assistive technology where their meaning is already expressed in text.

## Motion

The page uses a brief CSS entrance for the hero, profile panel and announcement, enabled only when `prefers-reduced-motion: no-preference`. Content remains visible without animation. Interactive links may use subtle 160ms colour, border, shadow and pressed-state transitions. No animation library is used.

## Responsive design

Build mobile-first. Let content wrap naturally, use responsive gutters and typography tokens, and switch to multi-column layouts only when there is room. Check that headings, controls and supporting text fit without overlap at narrow widths. Provide approximately 44px targets for icon-only actions. Avoid viewport-width font scaling and fixed-height content regions.

The footer uses a static release-year constant in the Server Component; update it deliberately when the release year changes rather than deriving it from request-time or client time.

## Browser and social branding

The browser icon is a self-contained square SVG using the `YM.` monogram as vector paths, with a navy field and cyan strokes for small-size legibility. The Apple touch icon is generated as a 180 × 180 PNG through the native App Router image convention. Open Graph and Twitter previews share the same 1200 × 630 source renderer, using a restrained technical dot field, low-opacity ambient colour, safe margins and system fonts. These source-based assets do not use portraits, external images or remote font requests.

## Extending the system

Add or adjust semantic CSS variables and their Tailwind `@theme inline` mappings before introducing repeated visual values. Reuse existing component primitives where they fit; create a new component only for repeated behavior or a clearly defined semantic role. Keep route-specific content local to its page and document meaningful design decisions here.