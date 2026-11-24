# UI/UX Specification: Public Landing Page

## Document Metadata

- **Product:** Actionable AI (A²I) Platform
- **Feature:** Public marketing site (`/`)
- **Version:** MVP (Phase 2 — editorial site)
- **Status:** Implemented
- **Owner:** Product Team
- **Last Updated:** 2026-11-24
- **Replaces:** Phase 1 public marketing site spec (long-scroll chapters, left-aligned hero, compare table)

---

## 1. Feature Overview

### Purpose

Convert B2B visitors — especially developers evaluating an embeddable agent — into signed-up users. The page must make three things obvious in under ten seconds:

1. This is not a chatbot that dumps help-center links.
2. The assistant can finish the request (plan, file, seat) in the product.
3. Destructive work never runs without a human confirmation.

### User Goal

Understand the product, trust that write-actions are gated, and start a free account without talking to sales.

### Primary Users

| Persona | Role on this page |
| --- | --- |
| David, Lead Engineer (Integrator) | Primary buyer. Scans for time-to-value, HITL, embed. |
| Sarah, Product / Technical Writer | Secondary. Looks for knowledge quality and review control. |
| Evaluator (security / founder) | Skims HITL, isolation, and data handling before approving a trial. |

End-users of *client* apps do not land here. Do not write copy as if they do.

### Entry Points

- Direct visit to `https://<product-domain>/`
- Referral from docs, GitHub, or engineering posts
- Logged-out visits to other public routes that link home

### Success Criteria

- Visitor can explain, in one sentence, that A²I embeds an agent which answers from uploaded knowledge *and* finishes account changes only after the customer confirms.
- Primary CTA (`Start free`) is visible above the fold and again at the close.
- Logged-in users who hit `/` go to `/dashboard`; logged-out users see this page.
- No 404s from header/footer links. If a destination is not shipped, omit the link.

---

## 2. Positioning

**One-liner:** An assistant that can finish the request.

**Category:** Developer infrastructure for in-product agents. Not a helpdesk, not a generic chatbot builder.

**Promise:** Answers from docs you upload. When the customer needs a change, it makes that change only after they agree. Live this week.

**Proof the page must show, not claim:** a chat that turns “cancel my subscription” into a confirmation of **that action** in plain language — then Go back / Confirm. Never show an endpoint in the widget.

**Do not say on this page:** MVP, v1, LangChain, OpenAPI, Shadow DOM, architecture codenames, “coming soon” as a feature, “enterprise-grade” without a concrete control next to it.

---

## 3. Brand & visual direction

The whole product uses **cream + ember + Fraunces**. Marketing, auth, dashboard, and the embeddable widget share the same tokens. Product frames (browser chrome, widget, HITL card) stay high-contrast white on the cream canvas. Ember is the only brand accent. Dark mode is a warm stone analog of the same system; the public landing page stays cream even if the visitor has dark selected.

The page is **editorial**, not a feature brochure. Layout language (sparse hero, hairline grid, manifesto chips, vertical capability tabs, story module, “Go deeper” cards, color-block close) is inspired by [mistral.ai](https://mistral.ai). Do not copy their pixel art, mascot, logos, or voice. Do not name them on the public page.

### 3.1 Accent: ember

| Token | Light (app-wide) | Use |
| --- | --- | --- |
| Background | `#F6F1EA` | Page canvas |
| Surface | `#FFFFFF` | Cards, panels, product frames |
| Elevated | `#FBF8F4` | Chrome, agent bubbles |
| Border | `#E7DFD6` | 1px rules, the main graphic device |
| Text | `#1C1917` | Headings, body |
| Muted text | `#57534E` | Supporting copy |
| **Accent** | `#C2410C` | Primary CTA, links, active states, color-block close |
| Accent hover | `#9A3412` | Hover / focus of accent |
| Danger | badge `#9F2D22` on `#FDE8E4` | HITL “Cannot be undone” |
| Success | `#0F766E` | Done lines |

No glow or glass. Product frames use a 1px border, not a drop shadow. Geometric corner marks on the hero are original rectangles and a hairline arc — never pixel characters.

### 3.2 Type and layout

- **Sans:** Inter. **Display (marketing):** Fraunces. **Mono:** JetBrains Mono (script tags only).
- **Hero and manifesto are centered.** Product modules, FAQ, and how-it-works are left-aligned.
- Shell: full width. Hairline grids (proof, go-deeper, how-it-works) go edge to edge inside the viewport with internal cell borders. Copy in those cells still uses `.m-shell` padding.
- Capability module: vertical tab rail on `lg+`; stacked tabs above the panel below `lg`.
- Motion: 150ms ease-out. Hero has no scroll-fade. Manifesto chips may rotate; honor `prefers-reduced-motion` by showing every chip at equal weight and not auto-advancing.

### 3.3 Buttons

- Primary: solid ember, white text. Header primary is a flush ember cell, not a rounded pill.
- Secondary: 1px border, white fill.
- No drop shadows. No gradient fills. The closing band is **solid ember**, not a gradient.

---

## 4. User flow

```text
Land on /
    ↓
Scan hero (headline + CTAs)
    ↓
Optional: Manifesto / Product / See it / How it works / Safety / FAQ
    ↓
Click "Start free"
    ↓
/signup
    ↓
Authenticated → /dashboard
```

Alternates: Log in → `/login`. Already logged in + visit `/` → redirect `/dashboard`.

---

## 5. Information architecture

```text
Public site
├── /                  Landing page (this spec)
├── /login
├── /signup
├── /recover-password
├── /terms
└── /privacy
```

In-page anchors on `/`: `#product`, `#see-it`, `#how-it-works`, `#safety`, `#faq`.

---

## 6. Screen: Landing page

### Layout (desktop)

```text
┌──────────────────────────────────────────────────────────────┐
│ Wordmark | Product | How it works | Safety | FAQ | Log in | Start │
├──────────────────────────────────────────────────────────────┤
│ Centered headline + CTAs · geometric corners                 │
├──────────┬──────────┬──────────┬─────────────────────────────┤
│ Your pages│ A yes, first│ Isolated chat│ This week           │
├──────────────────────────────────────────────────────────────┤
│ Manifesto + rotating chips                                   │
├──────────────────────────────────────────────────────────────┤
│ You decide…  ·  vertical tabs + artifact                     │
├──────────────────────────────────────────────────────────────┤
│ See it finish the request  ·  product scene                  │
├──────────┬──────────┬────────────────────────────────────────┤
│ 01 files │ 02 actions│ 03 snippet                            │
├──────────┬──────────┬────────────────────────────────────────┤
│ Control  │ Setup    │ Questions     (Go deeper)              │
├──────────────────────────────────────────────────────────────┤
│ Safety (HITL)                                                │
├──────────────────────────────────────────────────────────────┤
│ FAQ                                                          │
├──────────────────────────────────────────────────────────────┤
│ Ember closing band                                           │
├──────────────────────────────────────────────────────────────┤
│ Footer                                                       │
└──────────────────────────────────────────────────────────────┘
```

---

## 7. Global chrome

### 7.1 Header

Sticky, solid cream, 1px bottom border, 64px tall. Vertical hairlines between cells.

- **Left:** Wordmark “Actionable AI” (Fraunces, no dashboard mark).
- **Nav (lg+):** Product → `#product`; How it works → `#how-it-works`; Safety → `#safety`; FAQ → `#faq`.
- **Right:** Log in → `/login`; Start free → `/signup` as a full-height ember cell.
- **Below lg:** wordmark + dialog menu with the same links and both CTAs.

Do not put pricing, blog, docs, or changelog in the header until those pages exist.

### 7.2 Footer

Dark band. Wordmark + one-liner, then three columns: Product (in-page anchors), Account (Start free / Log in / Contact mailto), Legal (Terms / Privacy). Copyright + “For SaaS products”. No social icons unless profiles exist.

---

## 8. Sections and copy

Voice: direct, concrete, second person. Short sentences. Sell the task, not the install. Installer detail lives in How it works, in plain language.

### 8.1 Hero

**Headline:** An assistant that can finish the request.

**Subheadline:** It answers from the docs you upload. When the customer needs a change — a plan, a file, a seat — it makes that change only after they agree.

**Primary CTA:** Start free → `/signup`

**Secondary CTA:** See it work → `#see-it`

No eyebrow. No product screenshot in the hero — the scene lives in **See it**. Corners may hold original geometric marks.

### 8.2 Proof strip

Four facts in a hairline grid, visible at all breakpoints. No fake logos.

| Fact | Label |
| --- | --- |
| Your own pages | Answers come from the docs you upload. |
| A yes, first | Account changes wait for the customer. |
| Isolated chat | The widget will not restyle the app. |
| This week | Docs, a few actions, then it is in the product. |

### 8.3 Manifesto

**Line:** The customer should not leave the chat to

**Chips (rotate; all visible):** cancel a plan · export a file · change a seat · get an answer from your docs

### 8.4 Product (`#product`)

**Section title:** You decide how the assistant works in the product.

Vertical tabs. One panel visible at a time.

| Tab | Panel title | Body | Artifact |
| --- | --- | --- | --- |
| Knowledge | We read your pages. You keep the source of truth. | Help articles, billing rules, the product guide. If those pages don’t cover the question, the assistant says so. | Docs list + retrieved passage |
| Actions | The reply can be the file, the plan, or the seat. | Customers ask in the chat. They see what will happen. Then the product does it. | Export chat with zip ready |
| Control | A change waits on the customer. | Ending a plan, charging a card, or deleting an account shows what will happen in plain language. Confirm does it. Go back stops it. | Annotated HITL card |
| Embed | One snippet. The chat stays in its own frame. | Paste it in. It will not restyle the app. | Copyable `A2I.init({ workspace, token })` |

### 8.5 See it (`#see-it`)

**Section title:** See it finish the request.

Full-width product frame with scenario tabs:

1. Cancel a plan (default) — HITL card
2. Export invoices — done line with zip ready
3. Ask from docs — answer + passage citation

Decorative only. No live API.

### 8.6 How it works (`#how-it-works`)

**Section title:** Three steps. Then it is in the product.

Hairline three-column grid:

1. Add the pages — file chips
2. Name the changes — plan / file / seat with “Asks first”
3. Place the chat — copyable snippet; chat stays in its own frame

Do not bury the snippet in a `<details>` block. Do not say OpenAPI or Shadow DOM.

### 8.7 Go deeper

**Section title:** Go deeper.

Three cards, each a hash link:

| Card | Line | Target |
| --- | --- | --- |
| Control | A change waits on a yes. | `#safety` |
| Setup | Three steps. Then it is in the product. | `#how-it-works` |
| Questions | What it will not do on its own. | `#faq` |

### 8.8 Safety (`#safety`)

**Section title:** Nothing writes until they agree.

Body: Ending a plan, charging a card, or deleting an account shows what will happen in plain language. Confirm does it. Go back stops it. Your app still decides who is allowed.

Artifact: annotated HITL card (action / consequence / controls).

### 8.9 FAQ (`#faq`)

Accordion. One question open at a time. Include: can it change an account alone; missing docs; rewrite help center; GitHub required; restyle app; setup time; try before pay; where conversation goes (link Privacy).

### 8.10 Closing CTA

Solid ember band.

**Headline:** Start with one document.

**Subhead:** Name one change it is allowed to make. Then ask it something your customers already ask.

**Primary:** Start free (cream on ember) · **Secondary:** Log in (outlined)

---

## 9. Components (page-specific)

### HITL artifact

- Title: action in plain language. Badge: `Cannot be undone` when true.
- Body: consequence. **No** HTTP method, path, tool id, or “API.”
- Go back · Confirm. Decorative only on `/`.

### Scenario tabs

- `role="tablist"` with keyboard ArrowLeft / ArrowRight.
- Track `hero_scene` with `scene`: `cancel` | `export` | `ask`.

### Capability tabs

- `role="tablist"` with keyboard ArrowUp / ArrowDown (and ArrowLeft / ArrowRight as aliases).
- Track `capability_tab` with `tab`: `knowledge` | `actions` | `control` | `embed`.

### Embed snippet

- Matches dashboard widget init shape (`A2I.init`).
- Copy-to-clipboard control.

### Manifesto chips

- Visual only. Active chip announced with `aria-live="polite"`.

---

## 10. States, responsive, accessibility

- **Logged-in visit to `/`:** redirect to `/dashboard`.
- **lg+:** capability rail left, panel right; how-it-works and go-deeper as three columns.
- Below `lg`: single column, copy first. Capability tabs stack above the panel.
- Skip link targets `#hero-heading`.
- H1 once. Section titles `h2`. FAQ questions and capability panel titles `h3`.
- `scroll-margin-top` on anchored sections so sticky header does not cover titles.

---

## 11. SEO, social, analytics

**Title:** Actionable AI — An assistant that can finish the request.

**Meta description:** Put an assistant in your product. It answers from your docs and makes the change — a plan, a file, a seat — only after the customer agrees.

**Analytics events:**

| Event | When |
| --- | --- |
| `landing_view` | Page view |
| `cta_get_started` | Any “Start free” click, with `placement`: `header` \| `hero` \| `footer_band` |
| `cta_login` | Log in click |
| `nav_anchor` | In-page nav, with `target` id |
| `hero_scene` | Scenario tab selected, with `scene` |
| `capability_tab` | Product tab selected, with `tab` |

No fake live-chat widget on the marketing page.

---

## 12. Out of scope (MVP page)

- Pricing, blog, changelog, careers, docs nav
- Interactive sandbox on `/`
- Customer logo wall, invented quotes
- SOC2 / GDPR badges
- Localization
- Cookie modal that blocks the hero
- Competitor comparison table (the capability module and product scene do that work)

---

## 13. Implementation notes

- Source: `frontend/src/features/marketing/LandingPage.tsx`, `artifacts.tsx`, `LandingHeader.tsx`, `LandingFooter.tsx`, marketing tokens in `frontend/src/styles/index.css`.
- Playwright: `frontend/tests/landing.spec.ts` — promise, CTAs, manifesto / product / safety headings, no OpenAPI/Shadow DOM, scenario tabs, capability tabs.
