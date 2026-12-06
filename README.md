# Jonathan Farr Therapy — Website Redesign

Boutique private-pay therapy practice website redesign for **Jonathan Farr, M.Ed., M.S., LMHC** (`#10134`, Massachusetts), consolidated into a multi-variant React + Vite preview hub with a live Squarespace-style Design System Panel.

- **Current Live Site:** [https://www.jonathanfarrtherapy.com/](https://www.jonathanfarrtherapy.com/) ([/about](https://www.jonathanfarrtherapy.com/about))
- **GitHub Pages Preview:** [https://schrutesbeets.github.io/Jonathan-Farr-Therapy/](https://schrutesbeets.github.io/Jonathan-Farr-Therapy/)
- **Strategic Intake Brief:** [docs/Project Brief - Boutique Therapy Website Redesign.md](./docs/Project%20Brief%20-%20Boutique%20Therapy%20Website%20Redesign.md)
- **Existing Copy & URL Reference:** [docs/existing-site-reference.md](./docs/existing-site-reference.md)
- **Technical Architecture & Design System Guide:** [docs/architecture.md](./docs/architecture.md)

---

## 1. Strategic Positioning & Target Audience

Transitioning from general coverage to a specialized, private-pay practice requires an immediate five-second impression: **“This guy’s different.”**

### Core Niche
High-achievers struggling with imposter syndrome—especially adult children of narcissistic or abusive parents—who are ready to stop cycles of people-pleasing and emerge into a life that truly belongs to them.

### Key Populations Called Out
- **Aviation Professionals:** Pilots, Air Traffic Control Specialists (ATCS), and Flight Attendants navigating cockpit/controller stress and FAA medical certification concerns.
- **Performers & Creatives:** Musicians, actors, TV presenters, and creative directors battling performance anxiety and perfectionism.
- **Managers, Leaders & Academics:** Executives, product leads, and PhD candidates carrying high-stakes external expectations while feeling like a fraud internally.
- **Adult Children of Narcissistic Parents:** Breaking generational people-pleasing, establishing boundaries, and reconnecting daily behaviors to personal values.

### Why Private-Pay (\$200 / 55-Minute Virtual Session)
1. **Scheduling Flexibility:** Immediate openings Monday–Thursday without six-month in-network waitlists.
2. **Values-Driven Clarity:** Connecting daily behaviors back to sustainable personal values (community, relationships, self-confidence) rather than external metrics.
3. **Uniqueness & Candor:** Active, colorful, often humorous reflection and metaphor (such as the autocross tire-chirp limit) rather than passive clinical nodding.
4. **Out-of-Network Reimbursement:** Monthly superbills provided + instant out-of-network benefits verification via the integrated **Mentaya** widget.

---

## 2. Visual Language & Aesthetic Guardrails

- **Benchmarks:**
  - [**Braun**](https://www.braun.com/) — Functional industrial clarity, warm alabaster/carbon contrast, exposed structural hairlines, and purposeful signal-orange accents (`#E04F26`).
  - [**Rey Junco**](https://www.reyjunco.com/) — Strong editorial typography and clear narrative pacing (without purple color schemes).
- **Anti-Inspiration (Strictly Avoided):**
  - Generic therapy clichés (empty couches, stacked zen stones, waiting-room stock photography, muted beige/sage sameness).
  - Visual clutter or unintuitive navigation paths that obscure the primary CTA (**Schedule a Free 15-Minute Consultation**).

---

## 3. Consolidated Design Variations

The root route (`/`) renders the **Design Variations Switcher Hub** (`src/switcher/SwitcherHub.tsx`), linking to four independent design variations that each run their own layout, routes, and persisted Design System state:

| Route | Variation | Aesthetic & Typography | Routes & Key Components |
| :--- | :--- | :--- | :--- |
| `/` | **Switcher Hub** | Consolidated preview launcher (`src/switcher/SwitcherHub.tsx`) | Displays all 4 variations and `localStorage` customization badges |
| `/v1` | **Variation 01 · Braun Minimal** | Editorial & Minimal Grid (`Space Grotesk`, `Inter`, `JetBrains Mono`; warm alabaster & signal orange) | 4 core routes (`Home`, `About`, `Aviation`, `Services`) + `V1AutocrossConsole`, `V1PopulationTabs`, `V1FitChecker`, `V1ReimbursementCalculator`, `V1MediaLightbox`, `V1FaqAccordion` |
| `/v2` | **Variation 02 · Meriden Bold** | Bold & Dynamic Editorial (`Bodoni Moda`, `Plus Jakarta Sans`, `Oswald`; warm cream, vermilion & ochre) | 7 routes (`Home`, `About`, `Services`, `Aviation`, `Blog`, `BlogPost`, `Contact`) + `MeridenShapes`, `FaqAccordion` |
| `/v3` | **Variation 03 · Fletcher** | Atmospheric Dark & Celadon (`Unna`, `DM Sans`; deep pine-slate, celadon mist & burnished rust) | 7 routes (`Home`, `About`, `Services`, `Aviation`, `Blog`, `BlogPost`, `Contact`) + `FletcherFaqAccordion` |
| `/v4` | **Variation 04 · Devora** | Warm Linen, Deep Navy & Burnt Umber (`Onest`; crisp white, linen, midnight navy & burnt umber) | 7 routes (`Home`, `About`, `Services`, `Aviation`, `Blog`, `BlogPost`, `Contact`) + `DevoraApproachTabs`, `DevoraMilestoneTrack`, `DevoraColorFillText`, `DevoraFaqAccordion`, `DevoraLabel`, `useDevoraMotion`, inset atmospheric footer banner |

---

## 4. Live Design System Panel & Shared Systems

Every variation mounts the **Design System Panel** (`src/design-system/DesignSystemPanel.tsx`) and shared helpers:

- **38 Live-Editable Tokens (`SETTINGS_COUNT = 38`):** Covers **Fonts** (heading/body/accent families, scale, weight, line-height, tracking, transform), **Colors** (7 palette roles with adaptive foreground contrast), **Animations** (`none`, `fade`, `slide`, `scale`, `clip`, speed, ambient motion toggle, and live replay), **Spacing**, **Buttons**, **Forms**, and **Surfaces**.
- **Per-Variant Persistence & Portability:** Settings save independently to `localStorage` under `jft-ds-settings:<variantId>`, include an inline variant switcher dropdown inside the panel, and support validated JSON import/export (`schemaVersion: 1`) plus CSS snippet copying.
- **Theme-Adaptive Brand Logo:** `src/components/BrandLogoMark.tsx` renders Jonathan Farr Therapy's tree emblem via CSS `mask-image` (`bg-current`) so it automatically adapts to light, dark, and customized header themes across V1–V4.
- **Unified Scroll-Reveal Choreography:** `src/hooks/useScrollReveal.ts` (V1–V3) and `src/variants/v4/hooks/useDevoraMotion.ts` (V4) coordinate batched `IntersectionObserver` reveals, manual replay triggers from the Design System Panel, and `prefers-reduced-motion` fallbacks.
- **Subpath-Safe Static Assets:** `src/lib/assetUrl.ts` prefixes `public/` media with `import.meta.env.BASE_URL`, and `index.html` uses `%BASE_URL%` for both `favicon.ico` and the hero image preload so local (`/`) and GitHub Pages (`/Jonathan-Farr-Therapy/`) builds resolve consistently.

---

## 5. Repository Structure

```text
├── .github/workflows/
│   └── deploy.yml                   # GitHub Pages CI build & /v1../v4 subpath assembly
├── docs/
│   ├── Project Brief - Boutique Therapy Website Redesign.md
│   ├── architecture.md              # Technical architecture, tokens, motion & CI/CD guide
│   └── existing-site-reference.md   # Full copy & external URL snapshot of legacy Squarespace site
├── public/
│   ├── favicon.ico
│   └── media/                       # Self-hosted photography, brand mark, and vinyl loop video
├── scripts/
│   └── security-audit.mjs           # Zero-dependency pre-commit secret & public-env scanner
├── src/
│   ├── components/
│   │   ├── AmbientLoopVideo.tsx     # Reduced-motion-aware looping video helper
│   │   └── BrandLogoMark.tsx        # Theme-adaptive CSS mask tree logo mark
│   ├── design-system/
│   │   ├── DesignSystemPanel.tsx    # Live 38-token editor popover, presets, & JSON import/export
│   │   ├── cssBridge.ts             # Maps DesignSystemSettings to CSS custom properties
│   │   ├── fonts.ts                 # Google Fonts catalog & dynamic font loader
│   │   ├── panel.css
│   │   ├── presets.ts               # V1–V4 default settings, font packs, palettes & form packs
│   │   ├── schema.ts                # Types, SETTINGS_COUNT (38), validation & sanitization
│   │   ├── site-tokens.css          # Shared button, form, card, and motion token bindings
│   │   ├── storage.ts               # Variant-scoped localStorage & JSON import/export
│   │   └── useDesignSystem.ts       # React hook applying tokens & attributes to variant root
│   ├── hooks/
│   │   └── useScrollReveal.ts       # Batched IntersectionObserver scroll reveals (V1–V3)
│   ├── lib/
│   │   └── assetUrl.ts              # BASE_URL-aware asset path helper
│   ├── switcher/
│   │   ├── SwitcherHub.tsx          # Root (/) variation launcher
│   │   └── switcher.css
│   ├── variants/
│   │   ├── v1/                      # Variation 01 · Braun Minimal (Layout, 6 components, data, 4 pages, CSS)
│   │   ├── v2/                      # Variation 02 · Meriden Bold (Layout, 2 components, data, 7 pages, CSS)
│   │   ├── v3/                      # Variation 03 · Fletcher Editorial (Layout, FAQ accordion, data, 7 pages, CSS)
│   │   └── v4/                      # Variation 04 · Devora Modern (Layout, 5 components, hook, data, 7 pages, CSS)
│   ├── App.tsx                      # BrowserRouter (basename=BASE_URL) & /v1../v4 route tree
│   ├── index.css                    # Tailwind CSS v4 + variant & panel stylesheet imports
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts
```

---

## 6. Getting Started & Scripts

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run ESLint across the repository
npm run lint

# Type-check and build for production (base path "/")
npm run build

# Preview the production build locally
npm run preview

# Simulate the GitHub Pages subpath build locally
VITE_BASE_PATH=/Jonathan-Farr-Therapy/ npm run build && npm run preview

# Run pre-commit security & secret scan
npm run audit:secrets
```

---

## 7. Deployment (GitHub Pages)

The workflow in [.github/workflows/deploy.yml](./.github/workflows/deploy.yml) runs on pushes and pull requests to `main`:

1. Builds the consolidated SPA with `VITE_BASE_PATH=/Jonathan-Farr-Therapy/` (`vite.config.ts`).
2. Copies `dist/` into `_site/` and creates `_site/404.html` plus direct entrypoint copies at `_site/v1/index.html`, `_site/v2/index.html`, `_site/v3/index.html`, and `_site/v4/index.html` so direct loads of variant subpaths resolve cleanly on GitHub Pages.
3. On pushes to `main`, uploads `_site/` and deploys to the `github-pages` environment.
