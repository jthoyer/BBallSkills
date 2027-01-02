# Style Guide & Design System — Education Hub (ESPN Light Mode Style)

This repository follows a clean, professional sports-editorial design system inspired by high-readability sports network layouts (such as ESPN.com.au), tailored for the **Education** learning hub.

## Point of View

The interface makes learning feel like a professional sports intelligence & discovery network. It is structured, high-contrast, data-dense yet clean, and professional:
- **Background (`--bg-body`):** `#f1f5f9` (clean light slate)
- **Cards (`--bg-card`):** `#ffffff` (crisp white)
- **Primary Accent (`--espn-red`):** `#cc0000` (bold broadcast red)
- **Borders (`--border`):** `#e2e8f0` (structured borders)
- **Text Primary (`--text-main`):** `#0f172a` (deep slate navy)
- **Text Muted (`--text-muted`):** `#64748b` (supporting gray)

## Tokens

- **Colors:**
  - `espn-red`: `#cc0000` — primary actions, active tabs, brand headers
  - `bg-body`: `#f1f5f9` — page background
  - `bg-card`: `#ffffff` — surface cards
  - `border`: `#e2e8f0` — structural dividers
  - `text-main`: `#0f172a` — primary headings and text
  - `text-muted`: `#64748b` — metadata and secondary text
- **Radius:** 6px cards, 4px buttons/badges, 999px pills
- **Spacing:** 8px base rhythm with 12/16/20px grid gaps

## Typography

- **Font Family:** System sans-serif stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) for lightning-fast load times and crisp readability on all devices.
- **Hierarchy:**
  - Header logo: 24px bold italic
  - Section title / Eyebrow: 11-14px uppercase bold with left red accent border
  - Card title: 15–18px bold
  - Metadata: 11-12px muted uppercase

## Components

- **Top Bar / Header:** Bold red and black broadcast header with clear branding and community status notice.
- **Ticker Nav:** Horizontal scrollable category/route bar with active red bottom border.
- **Structured 3-Column Grid:** Sidebar filters/topics, center feed for primary tasks/games, and right column for news/headlines.
- **Drill / Learning Card:** Clean thumbnail box, category badge, bold title, and metadata footer.

## Interaction Rules

- Every clickable card and nav item features a clear hover state (subtle border color change to red or primary text shift).
- Focus rings are high-contrast and accessible.
- No self-hosted heavy web fonts; lightning-fast performance for poor signal environments.

## Practice pages

`site/css/practice.css`. These pages may use 72rem of width; the rest of the site keeps the reading column. Two columns on iPad landscape and portrait where they fit, one on a phone. The summary and timer cards are ink (`--color-text`) with white text and a white focus ring. The picked session uses the accent tint and an ink border, the same as an active filter.

## Playbook

`site/css/plays.css`. Uses the wide width. Three columns on iPad landscape (list, court, notes), two on iPad portrait, one on a phone. The court has its own tokens: `--color-court`, `--color-court-line` and `--color-ball`. Red is the point guard, ink is a teammate, a white ringed X is a defender. Solid arrow: move. Dashed red: pass. Dotted: dribble. Bar end: screen. Players slide between steps, except when the device asks for less motion.
