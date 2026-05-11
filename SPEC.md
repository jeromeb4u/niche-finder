# NicheFinder — Product Specification

## 1. Concept & Vision

NicheFinder is a niche discovery tool for aspiring YouTubers and TikTokers. The core insight: most creators pick oversaturated niches based on what everyone else is doing, missing the micro-niches where the real opportunity lies. NicheFinder analyzes any broad category and surfaces underserved micro-niches — specific enough to rank fast, broad enough to have an audience — with CPM estimates, competition scores, and first-mover opportunity grades.

The feel: an explorer finding buried treasure. Warm, optimistic, empowering. You're not competing — you're discovering an empty island.

## 2. Design Language

### Aesthetic Direction
Explorer/discovery vibe. Warm and optimistic — like a sunrise hike, not a corporate SaaS. Think Notion-meets-Adventure-Time.

### Color Palette
| Role        | Value     | Usage                          |
|-------------|-----------|--------------------------------|
| Background  | `#fef9f3` | Warm cream page background     |
| Surface     | `#ffffff` | Cards, nav, modals             |
| Border      | `#fed7aa` | Card borders, dividers          |
| Primary     | `#c2410c` | CTAs, logo accent, highlights   |
| Secondary   | `#0d9488` | Teal — feature icons, badges     |
| Success     | `#16a34a` | Opportunity score (high)        |
| Text        | `#1c1917` | Headings, body text             |
| Muted       | `#78716c` | Captions, meta text            |

### Typography
- **Font:** Inter (Google Fonts) — 300/400/500/600/700 weights
- **Headings:** 700, tight tracking
- **Body:** 400/500, relaxed line-height

### Motion Philosophy
- Subtle entrance animations (fade + slide-up on scroll)
- Hover lifts on cards (translateY -4px + shadow)
- Loading shimmer for the niche preview demo
- No aggressive animations — warm and inviting, not flashy

### Visual Assets
- Icons: Lucide React (consistent, clean)
- No stock photography — geometric/illustrative accents preferred
- Decorative: subtle dot-grid or topographic line patterns in hero background

## 3. Layout & Structure

### Page Sections (top to bottom)
1. **NavBar** — Logo "NicheFinder" | How It Works | Pricing | Login | Find Your Niche (CTA)
2. **Hero** — Headline "Stop guessing. Start winning." | Sub | Search input | Live demo preview
3. **Niche Preview** — Interactive mock: input → loading shimmer → micro-niche result cards
4. **Features Grid** — 6 cards in 3×2 grid
5. **How It Works** — 3 horizontal steps with icons
6. **Stats Bar** — 4 key metrics
7. **Testimonials** — 3 creator cards in a row
8. **Pricing** — 3-column pricing cards
9. **CTA Section** — Final conversion push
10. **Footer** — Links, copyright

### Responsive Strategy
- Desktop: full grid layouts
- Tablet: 2-column grids, stacked nav
- Mobile: single column, hamburger menu

## 4. Features & Interactions

### Hero Search Input
- Placeholder: "Try 'gaming', 'fitness', 'cooking'..."
- On enter/submit: triggers the Niche Preview demo animation
- Button: "Find Your Niche" → triggers same demo

### Niche Preview Demo
- Initial state: empty prompt text
- After input: shows a 1.5s loading shimmer
- Then reveals 3 mock micro-niche cards:
  - Name (e.g., "Minimalist Gaming Desk Setup under $200")
  - Opportunity Score badge (e.g., 87/100)
  - CPM Estimate (e.g., "$4.50 - $8.20 CPM")
  - Competition badge: Low / Medium / High
  - Audience demographics pill (e.g., "18-24 | Male | NA")
  - First-Mover grade: A / B / C

### Features Cards (6)
1. **Micro-Niche Discovery** — AI-powered sub-niche extraction
2. **CPM & Revenue Estimates** — Real-world advertising rate data
3. **Competition Scoring** — Saturation analysis per platform
4. **Audience Demographics** — Age, gender, geography breakdown
5. **First-Mover Opportunity Score** — Underserved niche grading
6. **Trending Niche Alerts** — Email notifications on rising niches

### Pricing Cards
- **Starter ($0/mo):** 5 niche searches, no account required
- **Creator ($15/mo):** 20 searches, save niches, email alerts
- **Pro ($39/mo):** Unlimited searches, API access, demographic deep-dives

### Interactions
- Card hover: lift + shadow
- Pricing card hover: border glow (primary color)
- CTA button: primary filled with subtle hover darken
- Nav links: underline slide-in on hover

## 5. Component Inventory

| Component         | States                                      |
|-------------------|---------------------------------------------|
| NavBar            | Default, scrolled (shadow)                  |
| SearchInput       | Empty, focused, filled                      |
| NicheCard         | Default, hover, loading-shimmer             |
| OpportunityBadge  | High (green), Medium (yellow), Low (red)    |
| CompetitionBadge  | Low, Medium, High                           |
| FeatureCard       | Default, hover                             |
| PricingCard       | Default, featured (highlighted), hover      |
| TestimonialCard   | Default                                     |
| StatItem          | Default                                     |
| CTAButton         | Default, hover, active                     |
| Footer            | Default                                     |

## 6. Technical Approach

### Stack
- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` + `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via `next/font/google`
- **Deployment:** Vercel (auto-connected via CLI token)

### File Structure
```
niche-finder/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
```

### API Design (future)
- `POST /api/analyze` — accepts broad interest, returns micro-niches array
- Each micro-niche: `{ name, cpmLow, cpmHigh, competition, demographics, opportunityScore }`

### Data Model (mock data for landing page)
```ts
interface MicroNiche {
  name: string;
  opportunityScore: number; // 0-100
  cpmLow: number;
  cpmHigh: number;
  competition: 'Low' | 'Medium' | 'High';
  demographics: string;
  firstMoverGrade: 'A' | 'B' | 'C';
}
```
