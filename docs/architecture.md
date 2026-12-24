# Technical Architecture & Design System Guide

This document describes the application architecture, routing, 38-token Design System, variant structure, scroll-reveal choreography, static asset resolution, and GitHub Pages CI/CD pipeline for the consolidated Jonathan Farr Therapy redesign preview. Section 7 captures the production information architecture, SEO/AEO, structured data, and analytics requirements to apply when launching the selected variant on `jonathanfarrtherapy.com` (paired with [tone-of-voice.md](./tone-of-voice.md)).

---

## 1. Routing & Multi-Variant Shell

The application is a React 18 + Vite 5 + Tailwind CSS v4 single-page application routed with `react-router-dom` v7 in [src/App.tsx](../src/App.tsx):

- `BrowserRouter` binds `basename={import.meta.env.BASE_URL}` so routes work identically at `/` (local dev/preview) and `/Jonathan-Farr-Therapy/` (GitHub Pages).
- `/` renders `SwitcherHub` ([src/switcher/SwitcherHub.tsx](../src/switcher/SwitcherHub.tsx)), which summarizes all four variations and checks `hasCustomSettings(variantId)` to show whether a variant has saved customizations in `localStorage`.
- Variant routes live under `/v1`, `/v2`, `/v3`, and `/v4`, each wrapped in its own layout component (`V1Layout`–`V4Layout`):
  - **`/v1` (Variation 01 · Braun Minimal):** `index`, `about`, `aviation-professionals`, `services`.
  - **`/v2` (Variation 02 · Meriden Bold):** `index`, `about`, `services`, `aviation-professionals`, `blog`, `blog/:slug`, `contact`.
  - **`/v3` (Variation 03 · Fletcher):** `index`, `about`, `services`, `aviation-professionals`, `blog`, `blog/:slug`, `contact`.
  - **`/v4` (Variation 04 · Devora):** `index`, `about`, `services`, `aviation-professionals`, `blog`, `blog/:slug`, `contact`.

---

## 2. Live Design System (`src/design-system/`)

Each variant layout calls `useDesignSystem(variantId, rootRef)` and mounts `DesignSystemPanel` so users can customize **38 design tokens** (`SETTINGS_COUNT = 38`) live without altering other variations.

### Core Modules

| File | Responsibility |
| :--- | :--- |
| [schema.ts](../src/design-system/schema.ts) | `DesignSystemSettings` & `DesignSystemExportPayload` types, `SETTINGS_COUNT` (`38`), and `validateAndSanitizeSettings()` (clamps numeric ranges, validates `#rrggbb` hex colors, font strings, and enums). |
| [presets.ts](../src/design-system/presets.ts) | Default token objects (`V1_DEFAULT_SETTINGS`–`V4_DEFAULT_SETTINGS`), 8 `FONT_PACKS`, 8 `COLOR_PALETTES`, and 4 `FORM_PACKS`. |
| [fonts.ts](../src/design-system/fonts.ts) | `FONT_CATALOG` across Display Serif, Sans-Serif, Condensed, and Monospace families, plus `ensureFontsLoaded()` to inject Google Fonts `<link>` tags on demand for non-preloaded selections. |
| [cssBridge.ts](../src/design-system/cssBridge.ts) | `buildCssVars()` converts `DesignSystemSettings` into shared `--ds-*` custom properties and variant-specific CSS variables (including `relativeLuminance` / `readableOnColor` contrast derivation) plus `generateCssSnippet()`. |
| [site-tokens.css](../src/design-system/site-tokens.css) | Binds `.ds-btn`, `.ds-input`, `.ds-card`, `.ds-container`, and `[data-ds-anim]` / `[data-ds-btn-fill]` / `[data-ds-form-style]` selectors to `--ds-*` variables. |
| [storage.ts](../src/design-system/storage.ts) | Persists customized settings in `localStorage` under `jft-ds-settings:<variantId>`, removes the key when equal to defaults, and implements `createExportJson()` / `parseImportedJson()`. |
| [useDesignSystem.ts](../src/design-system/useDesignSystem.ts) | Applies computed CSS custom properties and `data-ds-*` attributes to the variant root container, syncs `document.body.style.backgroundColor`, triggers font loading, and tracks `replayNonce`. |
| [DesignSystemPanel.tsx](../src/design-system/DesignSystemPanel.tsx) | Floating trigger + top-layer popover (`@oddbird/popover-polyfill` fallback for older browsers) with inline variant switcher (`resolveVariantPath`), presets, per-category controls, animation replay, reset, CSS copy, and JSON import/export. |

### Token Categories (38 Settings)

1. **Fonts (11):** `headingFamily`, `headingWeight`, `headingScale`, `headingLineHeight`, `headingLetterSpacing`, `headingTransform`, `bodyFamily`, `bodySize`, `bodyLineHeight`, `accentFamily`, `accentLetterSpacing`.
2. **Colors (7):** `pageBg`, `surfaceAlt`, `accentPrimary`, `accentSecondary`, `inkPrimary`, `inkSecondary`, `accentSoft`.
3. **Animations (3):** `style` (`none | fade | slide | scale | clip`), `speed` (`slow | medium | fast`), `ambientMotion`.
4. **Spacing (4):** `pageMaxWidth`, `siteMargin`, `sectionPaddingY`, `elementGap`.
5. **Buttons (5):** `shape` (`square | rounded | pill`), `fillStyle` (`solid | outline`), `borderWidth`, `paddingScale` (`compact | medium | generous`), `textTransform`.
6. **Forms (5):** `fieldStyle` (`outlined | filled | underline`), `fieldRadius`, `borderWidth`, `fieldSpacing`, `labelTransform`.
7. **Surfaces (3):** `cardRadius`, `borderWidth`, `elevation` (`none | subtle | lifted`).

---

## 3. Variation Highlights & Interactive Modules

### Variation 01 · Braun Minimal (`src/variants/v1/`)
- **Defaults:** `Space Grotesk` + `Inter` + `JetBrains Mono`; `#f6f5f1` page background, `#efede7` surface, `#e04f26` signal orange accent.
- **Interactive Modules (`src/variants/v1/components/`):**
  - `V1AutocrossConsole.tsx` — Interactive tire-grip limit dial (`0–100`) mapped to a semicircular gauge, autocross car/track photo toggle, and expandable boundary prompts.
  - `V1PopulationTabs.tsx` — Accessible single-row tablist (`hidden="until-found"` support for browser Find-in-Page) switching across core client populations.
  - `V1FitChecker.tsx` — Interactive clinical fit checklist contrasting "best fit" and "not for you" criteria with live status readout.
  - `V1ReimbursementCalculator.tsx` — Out-of-network cost estimator modeling `\$200` base session fee, reimbursement percentage presets, self-filing vs. Mentaya 5% claim submission, and session cadence.
  - `V1MediaLightbox.tsx` — Native `<dialog>` photo lightbox (`V1MediaLightboxProvider` + `V1MediaFigure`).
  - `V1FaqAccordion.tsx` — Native `<details>` accordion with expand/collapse-all controls.

### Variation 02 · Meriden Bold (`src/variants/v2/`)
- **Defaults:** `Bodoni Moda` + `Plus Jakarta Sans` + `Oswald`; `#fbecdc` warm cream, `#fa5537` vermilion, `#f4a950` ochre, `#362117` espresso ink.
- **Components:** `MeridenShapes.tsx` geometric emblems and `FaqAccordion.tsx`.

### Variation 03 · Fletcher Editorial (`src/variants/v3/`)
- **Defaults:** `Unna` + `DM Sans`; `#d4e0e0` celadon mist, `#b1462e` burnished rust, `#471c13` oxblood, `#1d2828` deep pine-slate ink.
- **Components:** `FletcherFaqAccordion.tsx` and edge-to-edge split editorial media layouts.

### Variation 04 · Devora Modern (`src/variants/v4/`)
- **Defaults:** `Onest` (`400` heading weight, tight `-0.04em` tracking); `#ffffff` crisp white, `#f4eee7` warm linen, `#84372d` burnt umber, `#102a3a` midnight navy, `#00131f` deep ink.
- **Components (`src/variants/v4/components/`):**
  - `DevoraApproachTabs.tsx` — Midnight navy interactive approach switcher pairing clinical phases with photography.
  - `DevoraMilestoneTrack.tsx` — Structured milestone progression band.
  - `DevoraColorFillText.tsx` — Scroll-responsive editorial text reveal.
  - `DevoraFaqAccordion.tsx` — Accessible FAQ accordion styled for Devora surfaces.
  - `DevoraLabel.tsx` — Standardized overline/section label primitive.
- **Layout:** Sticky adaptive header (`is-wide` measurement + `@oddbird/popover-polyfill` mobile menu) and an inset atmospheric `runway-28.jpg` footer banner (`V4Layout.tsx`).

---

## 4. Motion & Scroll-Reveal Choreography

- **V1–V3 (`src/hooks/useScrollReveal.ts`):**
  - Batches `.reveal-on-scroll` elements via `IntersectionObserver` (`rootMargin: '0px 0px -6% 0px'`, `threshold: 0.06`), assigns `--reveal-batch-idx` stagger indices, reveals elements already scrolled past (`rect.bottom < 0`), and replays `[data-hero-enter]` and visible targets when `replayNonce` increments from the Design System Panel.
  - Immediately reveals all targets when `animStyle === 'none'` or when `(prefers-reduced-motion: no-preference)` does not match.
- **V4 (`src/variants/v4/hooks/useDevoraMotion.ts`):**
  - Coordinates staggered `[data-blur-reveal]` hero cascades (`140ms` step), `[data-scroll-reveal]` content groups, and `[data-image-reveal]` media transitions inside `[data-variant="v4"]`, honoring `animStyle === 'none'` and reduced-motion preferences.
- **Looping Video (`src/components/AmbientLoopVideo.tsx`):**
  - Respects `ambientMotion` and `prefers-reduced-motion` for the `media/vinyl-spin.mp4` ambient loop.

---

## 5. Static Assets, Brand Mark & Favicon Resolution

- **Vite Base Path (`vite.config.ts`):** Reads `VITE_BASE_PATH` from the environment and defaults to `'/'`.
- **HTML `<head>` Links (`index.html`):** Uses Vite's `%BASE_URL%` token for both the favicon and hero preload:
  ```html
  <link rel="icon" href="%BASE_URL%favicon.ico" />
  <link rel="preload" as="image" href="%BASE_URL%media/jonathan-hero.jpg" fetchpriority="high" />
  ```
  Without an explicit `<link rel="icon">`, browsers fall back to `/favicon.ico` at the domain root, which fails when hosted under a repository subpath like `/Jonathan-Farr-Therapy/`.
- **Runtime Media Paths (`src/lib/assetUrl.ts`):** `assetUrl('media/...')` prepends `import.meta.env.BASE_URL` to every asset path in `public/media/`.
- **Adaptive Logo (`src/components/BrandLogoMark.tsx`):** Uses `assetUrl('media/jft-logo-white.png')` as a CSS `mask-image` on an element with `bg-current` and `forcedColorAdjust: 'none'`, allowing one monochrome PNG asset to render cleanly in any variant's ink color.

---

## 6. CI/CD & Security Guardrails

### GitHub Pages Deployment (`.github/workflows/deploy.yml`)
- Triggered on `push` / `pull_request` to `main` and `workflow_dispatch`.
- Builds with `VITE_BASE_PATH: /Jonathan-Farr-Therapy/` on Node.js 22.
- Assembles `_site/` with `dist/`, copies `index.html` to `404.html`, and creates static subpath entrypoints for `/v1`, `/v2`, `/v3`, and `/v4` (`_site/v*/index.html`).
- Deploys `_site/` to the `github-pages` environment on `main`.

### Pre-Commit Secret Audit (`scripts/security-audit.mjs`)
- Executed via `npm run audit:secrets`.
- Recursively scans `src`, `public`, `app`, `lib`, and `components` (skipping `.env.example`, `node_modules`, `.next`, `.git`, `dist`) for API keys, private key blocks, and dangerous public env prefixes (`NEXT_PUBLIC_*` / `VITE_*SECRET|PRIVATE_KEY|TOKEN`).

---

## 7. Production Information Architecture, SEO/AEO & Growth Strategy (2027 Readiness)

The current repository serves as a multi-variant design preview hub (`/` → `/v1`–`/v5`). When promoting the chosen variant to `jonathanfarrtherapy.com`, pair the visual design system and [tone-of-voice.md](./tone-of-voice.md) with the strategic architecture below so the live site earns both high-fee client trust and visibility across Google and AI assistants (ChatGPT, Claude, Perplexity).

### 7.1 Strategic Page Architecture (4-Specialty + Micro-Niche Framework)

A generic `Services` page with a bulleted list of populations no longer competes in search or AI retrieval. Each specialty page should have **one clear job**, pairing broader core specialties with high-intent micro-niches.

- **Core Pages:**
  - `/` — Home (5-second differentiator, clear Who/What/Where, autocross/tire-chirp reframe, clinical fingerprint, primary consultation CTA)
  - `/about` — Story, credentials (`LMHC #10134`), license verification, and candid fit criteria
  - `/services` — Logistics hub (100% virtual, 55-minute individual sessions, private-pay rationale, Mentaya out-of-network eligibility widget, named plain-English ACT framing, and links to each specialty page)
  - `/blog` & `/blog/:slug` — Narrative essays that reinforce Jonathan's clinical fingerprint and metaphors
  - `/contact` — Low-friction consultation booking, direct phone/email, and plain-English HIPAA reminder
- **Recommended 4 Specialty & Micro-Niche Pages:**
  1. **`/aviation-professionals` *(Micro-Niche Anchor — Existing)*:** Pilots, Air Traffic Control Specialists (ATCS), and Flight Attendants in Massachusetts. Covers FAA medical guidance, confidentiality, documentation fluency, and aviation-specific FAQs.
  2. **`/imposter-syndrome-therapy` *(Core Broad Specialty — Proposed)*:** High-achieving adults, managers, and leaders across Massachusetts. Anchors Jonathan's primary positioning around imposter syndrome, burnout limits, and values-driven work (ACT).
  3. **`/performers-and-creatives` *(Second Micro-Niche — Proposed)*:** Musicians, actors, TV presenters, journalists, and creatives dealing with performance anxiety and perfectionism—naturally cross-linked with *Promoted \**.
  4. **`/adult-children-of-narcissistic-parents` *(High-Intent Relational Specialty — Proposed)*:** Breaking people-pleasing cycles, fear of abandonment, and boundary-setting from within. *(Alternative priority: swap or follow with `/phd-and-graduate-students` as Specialty #5 depending on caseload demand.)*
- **Method Visibility:** Name **Acceptance and Commitment Therapy (ACT)** and cognitive reframing clearly on `/services` and `/imposter-syndrome-therapy`. If search demand justifies it post-launch, add a dedicated method page (`/act-therapy-massachusetts`).

### 7.2 Production Rendering, Metadata & Crawlability (SPA vs. Live Site)

- **Current Preview Reality:** `index.html` mounts a client-only Vite SPA (`<div id="root"></div>`) with a single shared `<title>` and `<meta name="description">`, and `src/App.tsx` manages client-side routing across `/v1`–`/v5`. That works cleanly for the GitHub Pages preview hub, but leaves non-JS or fast-pass crawlers (including several LLM fetchers) seeing identical metadata across routes.
- **Production Requirement:** Ship **pre-rendered / static HTML per route** when launching on `jonathanfarrtherapy.com`—via Vite SSG/prerendering, Astro/Next.js, or transferring the finalized design tokens and copy into clean semantic Squarespace pages.
- **Per-Route `<head>` Checklist:**
  - Unique `<title>` and `<meta name="description">` tailored to each page's single job (and Massachusetts geography where relevant).
  - Self-referencing `<link rel="canonical">` and OpenGraph/social preview tags.
  - One semantic `<h1>` per page with clean `H2`/`H3` question-format hierarchy matching client prompts.
  - Valid `robots.txt` and auto-generated `sitemap.xml` covering all canonical routes and blog posts (excluding any preview/variant routes).

### 7.3 Structured Data (JSON-LD Schema Markup)

Embed valid JSON-LD directly in the pre-rendered HTML of each production route so Google and AI systems can verify Jonathan's identity, licensure, geography, and answers unambiguously:

| Route / Page Type | Recommended Schema Types | Key Properties |
| :--- | :--- | :--- |
| **Home / Site-wide** | `MedicalBusiness` (or `ProfessionalService`) + `Person` | Practice name, `url`, `telephone` (`(617) 329-1075`), `email`, `areaServed: "Massachusetts"`, `priceRange` (verify `$225` vs. `$200`), `availableService` (Teletherapy / Individual Counseling), `sameAs` (SimplePractice, GBP, Psychology Today/PMHC links). |
| **About (`/about`)** | `Person` | `name: "Jonathan Farr"`, `jobTitle: "Licensed Mental Health Counselor"`, `hasCredential` (MA LMHC `#10134`, B.S. BU, M.Ed. UMass Amherst, M.S. Northeastern), `knowsAbout` (Imposter Syndrome, Aviation Mental Health, Acceptance and Commitment Therapy, Performance Anxiety). |
| **Specialty & Micro-Niche Pages** | `Service` (or `MedicalTherapy`) + `FAQPage` | Specific population/condition served, `areaServed: "Massachusetts"`, `provider` referencing Jonathan's `Person` `@id`. Every `FAQPage` entry **must** mirror visible FAQ copy word-for-word—never emit hidden or mismatched schema. |
| **Blog Posts (`/blog/:slug`)** | `BlogPosting` | `headline`, `datePublished`, `dateModified`, `author` linked to Jonathan's `Person` `@id`, `description`, `image`. |

### 7.4 Local Entity Authority (Google Business Profile for Virtual-Only Practices)

Even for a 100% telehealth practice, a verified **Google Business Profile (GBP)** acts as a major trust and entity signal for both local Google rankings and AI discovery.

- **Strategic Option to Evaluate:** Google prohibits PO boxes and virtual mailboxes for GBP verification. If local/AI discovery is a priority, Jonathan can consider a compliant part-time or hourly Massachusetts office arrangement that meets Google's physical-presence verification guidelines solely to establish and maintain a verified GBP (configured appropriately for appointment-only/hybrid or service-area rules).
- **Integration:** Once live, keep Name/Address/Phone (`NAP`) details consistent across the site footer, `/contact`, directory listings, and `sameAs` schema links.

### 7.5 Privacy-Safe Analytics & Inquiry Attribution (HIPAA-Conscious)

Track what drives consultations without collecting Protected Health Information (PHI) or violating client trust:

- **Google Search Console:** Monitor search queries, impressions, CTR, and indexing across specialty/micro-niche pages and blog essays.
- **Privacy-Respecting Web Analytics:** Use a cookie-minimal, privacy-first analytics tool (e.g., Plausible, Fathom, or carefully configured analytics without ad-tracking features) to track landing pages, scroll/engagement, and outbound clicks to SimplePractice consultation booking and the Mentaya eligibility widget.
- **Manual Intake Attribution:** Add a simple, non-sensitive *"How did you find me?"* prompt to the consultation request workflow (e.g., Google search, ChatGPT / Claude / Perplexity, therapist or colleague referral, Pilot Mental Health Campaign, podcast/social) to directly measure AI and specialty-page conversion.
- **Strict HIPAA Guardrail:** Never pass PHI, clinical notes, or free-text form contents into analytics events. Do **not** install third-party advertising pixels (Meta Pixel, Google Ads remarketing) or session-replay scripts (e.g., Hotjar/Clarity) on clinical, contact, or consultation pages.

### 7.6 Experience & Premium-Fee Alignment

Technical quality backs up the \$225 private-pay positioning—when the site feels fast, coherent, and intentional, prospective clients trust the caliber of the clinical work before they ever book:

- **Core Web Vitals:** Retain hero image preloading, self-hosted optimized media (`public/media/`), and `prefers-reduced-motion` support across motion hooks.
- **Frictionless Conversion:** Keep one unmistakable primary CTA (*"Schedule a Free, 15-Minute Consultation"*) accessible across header, hero, specialty closes, and mobile nav—paired with transparent fee info and the Mentaya eligibility checker.
- **Design System Discipline:** Lock the winning variant's finalized tokens (typography, contrast, spacing, surface hierarchy) before launch so every core, specialty, and blog route feels like one cohesive, boutique practice.
