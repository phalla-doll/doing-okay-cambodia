# តើអ្នកធ្វើល្អបានកម្រិតណា? — Doing Okay Cambodia

![តើអ្នកធ្វើល្អបានកម្រិតណា? — Doing Okay Cambodia](public/og-image.png)

An interactive, privacy-first Khmer-language web application that helps people in Cambodia put their life metrics into perspective against national, urban/rural, regional Asian, and global population data.

Enter your age, sex, income, height, weight, relationship status, education, and everyday assets to see where you stand — with **zero sign-in, zero backend storage, and zero cookies**. Every calculation runs entirely in your browser.

**Live Site:** [doingokay.manthaexperiment.fyi](https://doingokay.manthaexperiment.fyi/)  
**Repository:** [github.com/phalla-doll/doing-okay-cambodia](https://github.com/phalla-doll/doing-okay-cambodia)

---

## Features

### 1. Income Perspective (Cambodia, Global & Regional Asia)
- **Local Benchmarks:** Compare against **National (ទូទាំងប្រទេស)**, **Phnom Penh / Urban (ភ្នំពេញ)**, or **Provincial / Rural (តាមខេត្ត)** distributions.
- **Flexible Inputs:** Switch seamlessly between **USD ($)** and **KHR (៛)** (at 4,050 ៛/USD), **Monthly** and **Yearly** pay, and **Individual** vs. **Household** income.
- **Cambodia-Specific Context:** Highlights Cambodia's monthly **Tax on Salary exemption threshold (1,500,000 ៛)**, the **2026 factory minimum wage ($210)**, age-group medians, and multiples of the local median.
- **Worldwide Comparison:** Toggle between **Purchasing Power Parity (PPP / Price-Adjusted)** and **Nominal USD** global rankings.
- **Regional Asia Comparison:** See what your Cambodian income is equivalent to in **Vietnam**, **Malaysia**, **Japan**, and **Singapore** after adjusting for local cost-of-living (PPP) differences.

### 2. Height & Weight (BMI)
- Metric-only inputs with full Khmer unit labels (**សង់ទីម៉ែត្រ** and **គីឡូក្រាម**) and automatic Khmer numeral (`០–៩`) normalization.
- Compare your height and BMI against both Cambodian and worldwide distributions by sex, with WHO BMI categories and CDHS distribution breakdowns in the detail modal.

### 3. Relationships, Family, Education & Everyday Assets
- **Marriage & Children:** Contextualizes never-married, currently married, and previously married shares by sex, age group (`18–24`, `25–29`, `30–34`, `35–49`, `50+`), and urban/rural area, alongside median age at first marriage and children breakdowns.
- **Education:** Ranks educational attainment (`Primary or less`, `Secondary`, `Bachelor+`) by area and sex.
- **Everyday Assets:** Shows how common or rare owning a smartphone, motorbike, laptop, car, or land/home is among Cambodian households in your chosen area.

### 4. Interactive Detail Modals & Shareable PNG Card
- **Deep-Dive Modals:** Click *មើលលម្អិត* on any card to inspect distribution curves, regional comparisons, and Cambodian benchmarks.
- **High-Resolution Share Card:** Generates a crisp 3× Retina PNG summary card right on an HTML5 `<canvas>`:
  - Pick which sections to include (Income, Height, Weight, Relationships, Education).
  - Privacy-first by default: hides exact salary, age, and measurements unless you explicitly opt in (*បង្ហាញចម្លើយរបស់ខ្ញុំ*).
  - Download as PNG, copy image directly to clipboard, or share via the native Web Share API.

### 5. Sample Profiles & Responsive Polish
- **Try Sample Profiles:** Cycle through 6 realistic Cambodian personas (Phnom Penh tech worker, Siem Reap hotel supervisor, Kandal garment worker, Battambang public teacher, Phnom Penh banking manager, Kampot fresh graduate).
- **Mobile-First Usability:** Adapts cleanly across phones, tablets, and desktops with bottom-sheet modals on small screens, accessible touch targets, and `prefers-reduced-motion` support.

---

## Statistical Methodology

All computations live in [`src/lib/stats.ts`](src/lib/stats.ts) and read from [`src/data/cambodia-stats.json`](src/data/cambodia-stats.json):

| Metric | Method |
| --- | --- |
| **Income Percentiles** | Log-space interpolation across right-skewed quantile breakpoints (`P10` through `P99`), with smooth asymptotic extrapolation above `P99`. |
| **Age & Household Scaling** | Applies area-specific household multipliers (`1.85×`–`2.25×`) and age-bracket earning curves (`0.78×`–`1.14×`) to individual baselines. |
| **Global & Regional PPP** | Converts income to adult-equivalent USD, multiplies by Cambodia's ICP PPP factor (`2.65`) for global PPP ranking, or divides by each regional peer's price-level ratio (`pppMultiplier`) for Vietnam, Malaysia, Japan, and Singapore. |
| **Height & BMI** | Computes exact z-scores against sex-specific normal parameters (mean & SD) using the Abramowitz & Stegun normal CDF approximation (~`1e-7` accuracy). |
| **Marriage & Area Adjustment** | Starts from age- and sex-specific national census shares and applies a bounded urban/rural single-share offset to reflect later urban marriage patterns. |

---

## Data Sources

All reference benchmarks are bundled statically in [`src/data/cambodia-stats.json`](src/data/cambodia-stats.json) (version `2026.1`):

| Domain | Source | Period |
| --- | --- | --- |
| **Demographics & Education** | [National Institute of Statistics (NIS)](https://nis.gov.kh) General Population Census & MEF Data Portal | 2019 / 2024 |
| **Health, Height & BMI** | [Cambodia Demographic & Health Survey (CDHS)](https://dhsprogram.com) & WHO STEPS | 2021–2023 |
| **Income & Wages** | NIS Cambodia Socio-Economic Survey (CSES), MLVT Minimum Wage & [World Bank](https://data.worldbank.org) | 2024–2026 |
| **Global & Regional PPP** | World Bank ICP PPP, [WID.world](https://wid.world) & NCD-RisC Global Estimates | 2024–2025 |

> **Disclaimer:** These figures are synthesized statistical estimates intended for perspective and self-reflection, not formal financial, medical, or demographic advice.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) with custom CSS motion tokens
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animated numbers:** [NumberFlow](https://number-flow.barvian.me/) on the headline card statistics
- **Typography:** Google Sans (with full Khmer script support)
- **Hosting & Analytics:** [Cloudflare Workers](https://workers.cloudflare.com/) static assets + cookie-free [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)

---

## Project Structure

```text
.
├── index.html                           # App entry point, Khmer lang, SEO & JSON-LD metadata
├── package.json                         # Scripts and dependencies
├── vite.config.ts                       # Vite + React + Tailwind v4 + prod analytics injection
├── wrangler.jsonc                       # Cloudflare Workers static assets & custom domain config
├── public/                              # Static SEO, PWA & icon assets copied into dist/
│   ├── og-image.png                     # 1200×630 Open Graph / Twitter social preview image
│   ├── favicon.svg                      # Vector favicon (+ PNG/Apple Touch/PWA icon sizes)
│   ├── robots.txt                       # Crawler directives & sitemap pointer
│   ├── sitemap.xml                      # XML sitemap for doingokay.manthaexperiment.fyi
│   └── site.webmanifest                 # Web app manifest
└── src/
    ├── main.tsx                         # React root mount
    ├── App.tsx                          # Top bar, split workspace, collapsible sources footer
    ├── index.css                        # Tailwind import, motion tokens, animations & flag masks
    ├── data/
    │   └── cambodia-stats.json          # Bundled Cambodia, regional Asia & global statistical datasets
    ├── lib/
    │   ├── stats.ts                     # Pure statistical engine & percentile/PPP math
    │   ├── i18n.ts                      # Complete Khmer copy & formatting helpers
    │   └── useModalTransition.ts        # Mount/unmount transition state hook for modals
    └── components/
        ├── ProfileSidebar.tsx           # Left input panel, numeric normalization & sample presets
        ├── PerspectiveCards.tsx         # Main comparison cards & regional Asia grid
        ├── AnimatedNumber.tsx           # NumberFlow wrapper: animated digits for the headline percentages
        ├── VisualBars.tsx               # Custom SVG visualizations (bills, ruler, barbell, hearts, meters)
        ├── DetailsModal.tsx             # Topic deep-dive modal with distribution breakdowns
        ├── ShareCardModal.tsx           # 3× Retina HTML5 Canvas PNG card generator & share UI
        ├── SlidingSegmentedControl.tsx  # Smooth sliding pill segmented control
        └── CountryFlag.tsx              # Flag badge & SVG/PNG flag URL helpers
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ (or [Bun](https://bun.sh/))

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/phalla-doll/doing-okay-cambodia.git
cd doing-okay-cambodia

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the development server (http://localhost:3000)
npm run dev
```

### Deployment (Cloudflare Workers)

The production site is served as Cloudflare Workers static assets configured in [`wrangler.jsonc`](wrangler.jsonc) under the custom domain `doingokay.manthaexperiment.fyi` (with `not_found_handling: "single-page-application"`).

```bash
# Build production bundle (injects Cloudflare Web Analytics beacon into dist/index.html)
npm run build

# Deploy dist/ to Cloudflare Workers
npx wrangler deploy
```

> **Note:** The Cloudflare Web Analytics beacon is injected only during `npm run build` (via [`vite.config.ts`](vite.config.ts)), so local `npm run dev` sessions do not send traffic.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port `3000`. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes build output artifacts. |

---

## Updating Benchmarks or Copy

- **Statistical Data:** Edit [`src/data/cambodia-stats.json`](src/data/cambodia-stats.json) to update currency exchange rates (`khrPerUsd`), tax thresholds, income quantile breakpoints, regional peer countries, or sample profiles.
- **Khmer Copy & Labels:** Edit [`src/lib/i18n.ts`](src/lib/i18n.ts) to adjust any UI labels, modal descriptions, or formatting strings.

---

## Privacy

This application does not use accounts, databases, or cookies. All profile inputs and calculations happen locally in the browser, and form preferences are stored only in your browser's `localStorage` so your inputs stay intact across refreshes. Clearing site data or clicking **សារថ្មី (Reset)** restores the default values immediately. The live deployment uses cookie-free [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) for aggregate pageview metrics only — no personal or profile data is ever sent.
