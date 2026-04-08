# Design Brief

## Direction

NovaCare Hospital Dashboard — Emergency staff command center with clinical calm, data-first layout, and teal accents for critical alerts.

## Tone

Refined clinical minimal: calm confidence for high-stress environments, never playful or decorative.

## Differentiation

Subtle gradient background (white to soft cool teal) creates calming depth; minimal shadows and layered cards establish visual hierarchy without distraction in emergency contexts.

## Color Palette

| Token      | OKLCH           | Role                              |
| ---------- | --------------- | --------------------------------- |
| background | 0.98 0.002 260  | Primary surface, subtle warm-cool |
| foreground | 0.18 0.01 260   | Text, clinical calm               |
| card       | 0.99 0.001 260  | Card surfaces, minimal elevation  |
| primary    | 0.55 0.12 190   | Teal accent, critical data        |
| accent     | 0.6 0.15 190    | Secondary teal, alerts            |
| muted      | 0.92 0.006 260  | Secondary surfaces, low emphasis  |
| destructive| 0.55 0.2 25     | Red alerts, urgent actions        |

## Typography

- Display: Space Grotesk — headings, case IDs, metrics (tech-forward, medical precision)
- Body: DM Sans — case descriptions, UI labels, table content (clean, readable)
- Mono: JetBrains Mono — codes, IDs, technical references
- Scale: hero `text-3xl font-bold tracking-tight`, h2 `text-2xl font-semibold`, label `text-xs font-semibold uppercase`, body `text-sm`

## Elevation & Depth

Minimal shadows; depth through background tints and layering. Cards on card background with subtle 1px border. No glow or excessive shadows—clinical clarity prioritized.

## Structural Zones

| Zone    | Background  | Border                  | Notes                                          |
| ------- | ----------- | ----------------------- | ---------------------------------------------- |
| Header  | card/white  | `border-b border-border`| Hospital name, app title, minimal decoration   |
| Content | gradient    | —                       | Hero cards (beds), case table, dynamic content |
| Section | muted/40%   | —                       | Alternating subtle backgrounds for grouping    |

## Spacing & Rhythm

Spacious density (6–8px padding in cards, 2rem gaps between sections). Micro-spacing (2–4px) within data cells. Typography hierarchy and breathing room prioritized over compact layouts.

## Component Patterns

- Buttons: teal primary (`bg-primary text-white`), white outline secondary, red destructive; rounded 4–6px; hover: -5% lightness shift, `transition-smooth`
- Cards: white background, subtle 1px border, minimal shadow, 6px radius, 1rem padding
- Badges: pill-shaped teal or red, semibold label text, minimal padding
- Table rows: hover state with `bg-muted/30`, no row striping

## Motion

- Entrance: fade-in 200ms on case additions; slide-up on alerts
- Hover: subtle background color shift (opacity + lightness), no scale or rotation
- Decorative: none; animations reserved for functional feedback

## Constraints

- No decorative gradients, glows, or shadows
- Teal accent reserved for critical/primary data only
- No emoji or playful icons
- Data table rows refresh every 5 seconds without animation janking

## Signature Detail

Subtle cool-teal gradient background that establishes calm focus without distraction—clinical yet modern, grounded in hospital context.

