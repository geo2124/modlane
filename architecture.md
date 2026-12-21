# Modlane Solutions — Architecture & Design

## Product and architecture

A single-page, responsive corporate website prototype for Modlane Solutions. The site is a static React/Vite frontend served by the initialized Webdev `pnpm dev:static` runtime on port 3000. No server, database, authentication, external API, or customer-submission flow is part of this prototype. The only stateful interface behavior is local browser UI state (for example, the mobile navigation and ERP license selector). All navigation and prototype CTAs use in-page anchors; there are no forms or real booking/contact features.

The existing React entry and route remain in place. The homepage is composed in `client/src/pages/Home.tsx`, with responsive brand styling in `client/src/index.css`. The supplied logo is preserved at `public/assets/modlane-logo.png`. `public/manus-routes.json` declares the sole `/` route.

## Design

### Design Movement

**Executive technology editorial**: a calm, premium business-consultancy aesthetic that combines restrained magazine-like typography with precise software-interface motifs and a clear enterprise information hierarchy.

### Core Principles

1. Make complex offers immediately scannable with strong headings, short explanations, labels, and whitespace.
2. Frame technology as a practical response to business needs, not as technology for its own sake.
3. Balance confident corporate structure with small moments of human warmth and forward motion.
4. Keep all prototype interactions explicit, accessible, and local; never imply that a form or integration is live.

### Color Philosophy

Honor the supplied brand mix: approximately 45% white, 25% Deep Navy `#172B40`, 15% soft background `#F4F7F9`, 10% Engineered Blue `#326B91`, and 5% Muted Teal `#4B9B96`. Deep Navy carries trust and decision-making hierarchy; Engineered Blue marks action and technical focus; Muted Teal is a selective signal for progress, clarity, and positive emphasis; Steel Blue `#A8B7C5` supports diagrams, dividers, and secondary UI. Maintain strong text contrast and reserve rich color blocks for section anchors and the Founding 20 offer.

### Layout Paradigm

An editorial, long-scroll landing page with a wide asymmetric hero, staggered service compositions, alternating pale and navy section bands, and a deliberately compact reading measure. Content is not forced into one repeated card grid: feature lists, number-led process steps, an ERP license selector, a composed AI operations visual, and three service-pathway cards each use the layout best suited to the information. The primary desktop content width is approximately 1180px with generous gutters.

### Signature Elements

- A circular, layered “20” seal as the visual centerpiece of the introductory consultancy offer.
- Thin Engineered Blue rails, small uppercase section indices, and connector lines that suggest clear operational pathways.
- A custom in-page software-operations preview assembled from HTML/CSS UI cards and chart lines, rather than stock photography.

### Interaction Philosophy

Keep the interface clear and low-friction: sticky desktop navigation, a keyboard-operable mobile navigation toggle, anchor links, visible hover/focus treatments, and locally selectable Nexus license details. Local UI state is presentation-only. Calls to action scroll to relevant sections; a subtle prototype note clarifies that no real lead capture or booking is wired up.

### Animation

Use short, subtle transitions for hover, focus, menu opening, and selector changes. Avoid scroll-jacking, looping motion, or animation that competes with reading. Respect `prefers-reduced-motion: reduce`; all content remains visible and understandable without animation.

### Typography System

Use Manrope for expressive high-level headings and Inter for navigation, body copy, labels, and interface details, with system sans-serif fallbacks. Headings use a compact line height and restrained negative tracking; body copy uses a comfortable ~1.65 line-height; uppercase labels use small text, medium weight, and expanded tracking. Load the font families from Google Fonts in the HTML shell, with fallbacks for offline availability.

### Brand Essence

**Positioning:** A practical strategy and technology partner helping growing businesses turn operational friction into lasting capability. **Personality:** discerning, capable, collaborative.

### Brand Voice

Headlines are confident and specific; supporting copy is human, direct, and grounded in business outcomes; CTAs describe the next step without implying unavailable functionality. Examples: “Better decisions. Better systems. Room to grow.” and “Start with clarity. Build what your business actually needs.”

### Wordmark & Logo

Use the user-supplied Modlane Solutions logo as the authoritative wordmark. Preserve its original proportions and use a containment fit on light backgrounds; do not redraw, distort, or recolor it.

### Signature Brand Color

Engineered Blue `#326B91` is the ownable action color, used with restraint against the signature Deep Navy `#172B40` and white canvas.
