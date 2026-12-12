# DESIGN.md — St. Anthony's Motors Ltd

Independent German car specialist working out of a railway arch on
Winchelsea Road, Forest Gate (E7). The site's one job: get a local driver
to call, or to ask for a quote. Most visitors are on a phone.

## Idea

**The arch.** The garage is in a London railway arch, and that is the one
memorable thing on the page: the hero photo sits inside a brick arch
(radiating voussoirs above, horizontal courses below). Everything else is
square-edged and quiet so the arch is the only curve that matters.

## Colour

| Token | Value | Role |
|---|---|---|
| `--soot` | `#221E1B` | Header, hero, footer. Exactly the logo's background, so the logo PNG sits flush. |
| `--soot-2` | `#2F2A26` | Raised surfaces and dividers on soot. |
| `--signal` | `#D3242C` | Primary buttons and the logo red. White text on it is 5:1. Never body text on soot. |
| `--signal-dark` | `#AF1B22` | Primary hover; links on light backgrounds. |
| `--stock` | `#CDAA6E` | London stock brick. The arch, focus rings and small marks on soot (7.6:1 on soot). |
| `--paper` | `#FFFFFF` | Main background. |
| `--concrete` | `#ECEEEE` | Alternate section background (cool, not cream). |
| `--ink` | `#1C1D1F` | Body text on light. |
| `--steel` | `#565E66` | Secondary text on light (6.4:1 on white). |
| `--line` | `#D3D8DB` | Hairlines and borders on light. |
| `--fog` | `#B9B2AB` | Secondary text on soot (8:1). |

No gradients for decoration, no shadows.

## Typography

One family, two widths: **Archivo** (Google Fonts, variable `wdth` 62–125).

- Display: Archivo, `font-stretch: 118%`, weight 800, tracking `-0.015em`, sentence case.
- Body: Archivo, `font-stretch: 100%`, weight 400 / 600, 17px, line-height 1.6, max 62ch.

Scale (px): 14 · 16 · 17 · 20 · 26 · 34 · 46 · hero `clamp(40px, 6vw, 72px)`.
No all-caps labels and no eyebrow labels above headings.

## Spacing and shape

- 8px scale: 8, 16, 24, 32, 48, 64, 96, 128. Sections: 96px desktop, 64px phone.
- Content width 1180px; text blocks 62ch.
- Radius: 3px on buttons and inputs, 0 everywhere else. The arch is the only curve.
- Borders, not shadows.

## Components

- **Primary button**: signal background, white text, 3px radius, 48px tall. Hover signal-dark. Focus: 3px stock outline, 2px offset.
- **Secondary button**: 1.5px border in the current text colour, transparent fill.
- **Price board**: rows of service / description / price, hairline between rows, prices right-aligned in tabular figures. Used instead of identical service cards.
- **Open status**: live "Open now until 6pm" / "Closed, opens 9am Monday" from London time.
- **FAQ**: native `<details>`; the + turns to − on open.
- **Phone bar**: on screens under 760px a sticky bottom bar with Call and Get a quote.

## Imagery and icons

- One photo in the hero arch. Swap the Unsplash placeholder for a real photo of the arch or workshop when available.
- Inline stroke icons, 1.75px stroke, only where they help scanning (phone, pin, clock).

## Motion

One moment only: on load, the hero photo rises into the arch. Disabled under `prefers-reduced-motion`.
