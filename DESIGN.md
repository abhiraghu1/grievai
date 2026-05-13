# GrievAI Design Brief

**Project:** Civic grievance management platform for Indian citizens | **Aesthetic:** Professional government portal, trustworthy, accessible, functional

## Tone & Purpose

Civic duty, transparency, institutional trust. Citizens file grievances with confidence; officials resolve them systematically. Visual language mirrors Indian government portals (NIC style) — professional, no-nonsense, focus on clarity over decoration.

## Palette (OKLCH)

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| Primary | 0.32 0.15 260 (deep blue) | 0.62 0.14 260 | Headers, primary actions, active states |
| Accent | 0.63 0.19 60 (amber/gold) | 0.70 0.22 60 | CTA buttons, highlights, emphasis |
| Background | 0.98 0 0 (near white) | 0.12 0 0 (deep dark) | Page background |
| Card | 1.0 0 0 (white) | 0.16 0.01 0 (card dark) | Content containers |
| Muted | 0.9 0.01 0 | 0.20 0.01 0 | Secondary containers, disabled states |
| Destructive | 0.55 0.22 25 (red) | 0.65 0.19 22 | Rejection, errors, critical status |

## Status Colors (Semantic)

| Status | OKLCH Light | OKLCH Dark | Meaning |
| --- | --- | --- | --- |
| Pending | 0.63 0.19 60 | 0.70 0.22 60 | Awaiting processing (amber) |
| In-Progress | 0.52 0.18 260 | 0.62 0.14 260 | Being reviewed/worked on (blue) |
| Under-Review | 0.45 0.16 280 | 0.58 0.15 280 | Escalated to authority (indigo) |
| Resolved | 0.53 0.18 155 | 0.65 0.18 155 | Successfully closed (green) |
| Rejected | 0.55 0.22 25 | 0.65 0.19 22 | Dismissed or invalid (red) |
| Escalated | 0.65 0.22 30 | 0.72 0.20 30 | Raised to higher authority (orange) |

## Typography

| Layer | Font | Scale | Weight | Usage |
| --- | --- | --- | --- | --- |
| Display | Inter | 32–48px | 700 | Page titles, hero headings |
| Body | Inter | 14–18px | 400–500 | Content, form labels, descriptions |
| Mono | System mono | 12–14px | 400 | Status IDs, timestamps, code snippets |

## Structural Zones

| Zone | Background | Treatment | Purpose |
| --- | --- | --- | --- |
| Header | Primary (deep blue) | Solid, no border | Navigation, branding |
| Navigation | Primary | Text white, hover subtle blue | Primary and secondary nav |
| Main Content | Background (light gray/white) | Vertical card grid | Form, feed, dashboard |
| Card Container | Card (white) | 1px border, subtle shadow | Complaint entry, filter panel |
| Sidebar (Admin) | Muted (light gray) | Light background, no border | Filters, quick stats |
| Footer | Muted with border-top | Light gray, thin divider | Links, copyright, minimal |

## Component Patterns

- **Buttons:** Amber CTA (primary action), blue secondary (form submission), white outline (cancellation). Rounded corners (8px), 12px vertical padding, 16px horizontal.
- **Form Inputs:** Light gray background, 1px border, 8px radius, focus ring in primary color.
- **Cards:** White background, 1px light border, 8px radius, hover lift (shadow-md).
- **Status Badges:** Semantic background color, contrast text (light text on dark bg), 4px radius, 8px horizontal padding.
- **Tables:** Striped rows (alternating muted-50 backgrounds), header row in primary color with white text, 1px border-bottom between rows.

## Motion & Interaction

- **Transition:** `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` for state changes (hover, focus, active).
- **Button Hover:** Subtle background shift (darker), no scale or skew.
- **Card Hover:** Shadow elevation (+4px), text unchanged.
- **Focus Ring:** 2px primary color ring, inset on inputs, outset on buttons.
- **Loading State:** Subtle pulsing opacity, no spinning animations.

## Elevation & Depth

- **Flat (z0):** Body background, most text.
- **Raised (z1):** Cards, modals, dropdowns. Subtle shadow (0 1px 3px rgba(0,0,0,0.1)).
- **Floating (z2):** Tooltips, alerts, popovers. Stronger shadow (0 4px 12px rgba(0,0,0,0.15)).

## Signature Detail

**Complaint ID Badge:** Every grievance displays a unique ID in a monospace font with a primary-color background pill — immediately differentiates this platform from generic forms. IDs are scannable, searchable, and reinforce the civic authority aesthetic.

## Spacing & Rhythm

- **Grid Base:** 8px unit. Padding: 16px (2x), 24px (3x), 32px (4x), 48px (6x). Margins: same scale.
- **Vertical Rhythm:** 1.5 line-height for body text, 1.2 for headings. Breathing room between sections: 24–32px.
- **Mobile:** Reduced padding (12px sections), full-width cards, single-column layout.

## Dark Mode

Light mode optimized for government portals (white backgrounds, strong contrast); dark mode available for low-light access. Primary blue deepens to 0.62L, backgrounds shift to near-black (0.12L), cards to 0.16L. Text contrast maintained (WCAG AA+) throughout.

## Anti-Patterns Avoided

- No gradients, bevels, or skeuomorphism — civic authority demands flat, clean design.
- No animations on page load — focus on content clarity, not decoration.
- No custom icons — use simple, universally-understood SF Symbols or system icons.
- No excessive whitespace — content-focused density with intentional breathing room.
- No hover animations that distract from reading — subtle shadow lift only.
