# DESIGN.md — @agusbpl Visual Identity System

Unified editorial identity shared across the personal website (`agusbpl-code.github.io`) and the YouTube channel (`@agusbpl`), derived from the *Lumbre* thumbnail aesthetic.

## Core positioning

> **Builder & Technical Creator** — *"I build BI dashboards, data systems, and practical AI tools — and document how they work on YouTube."*

| Priority | Audience | Primary conversion path |
|----------|----------|-------------------------|
| 1 | YouTube viewers | Inline video facade + YouTube channel CTA |
| 2 | Freelance / SMB clients | Flagship **BI & Dashboards** service + direct WhatsApp / Email |
| 3 | Data / AI recruiters | GitHub + Stack & UNLP background + `@media print` PDF CV |

## Color tokens

| Role | Light mode (Default) | Dark mode (Toggle) | Usage rule |
|------|----------------------|--------------------|------------|
| Page background | `#FFFFFF` | `#141413` | Crisp gallery white (avoid reflexive AI beige/cream) |
| Secondary surface | `#F4F5F7` | `#262522` | Subtle pills, stat boxes, language rows |
| Primary text / ink | `#141413` | `#FAF8F4` | Headlines, body copy, primary buttons (light mode) |
| Signature accent | `#F2CC39` (Editorial Yellow) | `#F2CC39` | Surfaces, badges, portrait backdrop, underlines — **never yellow text on white** |
| Technical detail | `#2D3250` (Slate Navy) | `#CBD5E1` | Subheadline, SQL/ML/BI tags, stats |
| Hairline border | `#E2E5EA` | `#32302B` | Clean 1px structural borders |

## Typography (Strict 2-font rule)

| Role | Font | Weights | Where it is used |
|------|------|---------|------------------|
| Display headlines | **Playfair Display** | 700, 800 | `h1` and `h2` ONLY (matches YouTube thumbnail serif) |
| UI, body & metrics | **IBM Plex Sans** | 400, 500, 600, 700 | Everything else: navbar, `h3`, body, tags, pills, buttons, tabular numbers |

Do **not** add a third font family (no monospace font mixed into hero pills or stat cards).

## YouTube continuity rules

- **Channel avatar:** `assets/youtube_avatar.png` — transparent dark-polo portrait over `#F7DA59 → #E8BE27` radial editorial yellow.
- **Thumbnails:** Solid `#F2CC39` editorial yellow background, bold `#141413` serif title, `#FAF8F4` pill detail with `#2D3250` icon/accent.
- **Hero portrait:** Uses the exact same yellow backdrop so clicks from YouTube to the website feel continuous.

## Anti-slop guardrails

- No purple/cyan AI gradients or blurry neon background orbs.
- No visitor-editable CRUD (`localStorage` add/edit/delete) on a public portfolio.
- No inset side-tab stripe shadows on rounded cards; use full `1.5px` borders + subtle surface tint.
- Never list *"Vibe Coding"* in skills or project copy; use *AI-Assisted Development* or *Rapid Prototyping*.
