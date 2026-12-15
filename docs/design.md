# Kiroku (記録) — Design System & UI/UX Specification

> **Brand:** Kiroku (`KirokuAnime`) — *Modern Anime Archive & Tracker*  
> **Design Philosophy:** Editorial Minimalism meets Modern Streaming Shell (**Anti-Slop**)  
> **Modes:** Light Mode (Default Editorial) & Dark Mode (Obsidian Matte)  
> **Localization:** Bilingual — Bahasa Indonesia (`ID`) & English (`EN`)

---

## 1. Brand Identity & Aesthetic Direction

**Kiroku (記録)** means *"record / archive / chronicle"* in Japanese. Instead of generic dark-neon anime templates, Kiroku adopts a calm, high-contrast, editorial streaming aesthetic inspired by tactile Japanese print/stamps (*hanko*) and modern media platforms (Apple TV+, MUBI, Letterboxd):

- **Interactive Dashboard Shell (v2):** A clean docked left sidebar (`w-[258px]`) housing primary navigation and **visual Continue Watching backdrop cards** (with episode progress percentage and crimson progress bar), paired with an interactive main canvas: format dropdown + search bar with inline filter trigger, a **Stacked Peek Hero Carousel**, an **interactive Genre Filter Strip** with `< >` carousel controls, and a crisp 5-column portrait catalog grid.
- **Single Authoritative Accent:** **Hanko Crimson** (`#DC2626` / `#E11D48`) used sparingly for active states, primary indicators, and watch progress bars—never overused on every card or button.
- **Anti-Slop Rules (Strict):**
  - **NO** purple/magenta/cyan neon gradients or glowing drop shadows.
  - **NO** emojis used as UI icons (use crisp `lucide-react` stroke icons exclusively).
  - **NO** unreadable text directly over busy images—always use a calibrated bottom/left gradient scrim (`from-black/85 via-black/40 to-transparent`).
  - **NO** cluttered 8-tile category widgets competing with the hero banner.
  - **NO** layout shift (`CLS`) on image load or hover scale clipping.

---

## 2. Color Tokens (3-Layer Architecture)

All colors are defined as CSS custom properties in `app/globals.css` and wired into Tailwind CSS v4 `@theme inline`. Every text/background pairing meets **WCAG AA (≥ 4.5:1)** contrast.

### 2.1 Light Mode (Editorial Off-White)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F3F4F6` | Outer application backdrop |
| `--bg-surface` | `#FFFFFF` | Floating sidebar, cards, modals, search input |
| `--bg-surface-muted` | `#F8F9FA` | Subtle hover fills, table headers, secondary chips |
| `--bg-surface-elevated` | `#FFFFFF` | Dropdowns, popovers, mobile drawer |
| `--text-primary` | `#111318` | Headings, anime titles, active labels (`17.4:1` on white) |
| `--text-secondary` | `#4B5563` | Descriptions, metadata, nav items (`7.5:1` on white) |
| `--text-muted` | `#6B7280` | Captions, placeholders, timestamps (`5.0:1` on white) |
| `--border-subtle` | `#E5E7EB` | 1px hairlines, dividers, card outlines |
| `--border-strong` | `#D1D5DB` | Focused borders, active input borders |
| `--accent` | `#D91E36` | Hanko Crimson — active pill, active nav indicator, progress bar |
| `--accent-hover` | `#B91C2E` | Primary accent hover state |
| `--accent-soft` | `#FEF2F2` | Subtle crimson tint for active nav item background |
| `--accent-foreground` | `#FFFFFF` | Text on crimson pill (`5.4:1` contrast) |

### 2.2 Dark Mode (Deep Slate Cinema)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0E1518` | Outer application backdrop (deep cinema slate) |
| `--bg-surface` | `#141D21` | Docked sidebar, cards, modals, search input |
| `--bg-surface-muted` | `#1C272C` | Pill fills, hover states, filter trigger, skeleton loaders |
| `--bg-surface-elevated` | `#192429` | Dropdowns, popovers, mobile drawer |
| `--text-primary` | `#F9F8FF` | Headings, anime titles, active labels (`17.2:1` on `#0E1518`) |
| `--text-secondary` | `#959CA3` | Descriptions, metadata, nav items (`6.7:1` on `#0E1518`) |
| `--text-muted` | `#6E7881` | Captions, placeholders, timestamps (`4.6:1` on `#0E1518`) |
| `--border-subtle` | `#243238` | 1px hairlines, dividers, card outlines |
| `--border-strong` | `#32444C` | Focused borders, active input borders |
| `--accent` | `#E11D48` | Luminous Hanko Crimson (brand seal, progress bars, active indicator) |
| `--accent-hover` | `#F43F5E` | Accent hover state on dark surfaces |
| `--accent-soft` | `rgba(225, 29, 72, 0.16)` | Subtle crimson tint for active highlights |
| `--accent-foreground` | `#FFFFFF` | Text on crimson pill (`4.7:1` contrast) |

### 2.3 Semantic Status Colors (Watchlist Tracking)

| Status | Light Mode Badge | Dark Mode Badge |
| :--- | :--- | :--- |
| **Watching** | `#D91E36` text / `#FEF2F2` bg | `#FB7185` text / `rgba(225,29,72,0.16)` bg |
| **Completed** | `#047857` text / `#ECFDF5` bg | `#34D399` text / `rgba(16,185,129,0.16)` bg |
| **Plan to Watch** | `#1D4ED8` text / `#EFF6FF` bg | `#60A5FA` text / `rgba(59,130,246,0.16)` bg |
| **Dropped** | `#6B7280` text / `#F3F4F6` bg | `#9CA3AF` text / `rgba(156,163,175,0.16)` bg |
| **Rating Star** | `#D97706` (Amber 600) | `#FBBF24` (Amber 400) |

---

## 3. Typography System

Loaded via `next/font/google` in `app/layout.tsx` with zero FOUT/FOIT:

| Role | Font Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `Outfit` (`--font-outfit`) | `500, 600, 700, 800` | Brand wordmark, Hero title, section headings, card titles |
| **Body / UI** | `Work Sans` (`--font-work-sans`) | `400, 500, 600` | Navigation, synopses, filters, buttons, labels |
| **Mono / Metadata** | `JetBrains Mono` (`--font-mono`) | `400, 500, 600` | Scores (`8.92`), episode progress (`EP 08/12`), schedule times, ranks (`#01`) |

### Type Scale & Rules
- **Hero Title:** `text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]` (use `text-balance`).
- **Page Heading:** `text-2xl md:text-3xl font-bold tracking-tight`.
- **Section Heading:** `text-lg md:text-xl font-semibold tracking-tight`.
- **Card Title:** `text-sm md:text-[15px] font-semibold leading-snug line-clamp-2`.
- **Metadata / Scores:** `font-mono text-xs tabular-nums` so numbers align cleanly across grids and lists.

---

## 4. Layout & Spatial System

### 4.1 Desktop Shell (`≥ 1024px`)
- Full-height two-column dashboard shell (`max-w-[1600px] mx-auto`).
- **Docked Left Sidebar (`w-[258px] shrink-0`):**
  - Sticky (`sticky top-0 h-screen`), `bg-[var(--bg-surface)]`, `border-r border-[var(--border-subtle)]`.
  - **Top:** Kiroku logo mark (crimson *hanko* seal with `記` + **kiroku** wordmark).
  - **Primary Nav:** Home, Watchlist & Favorites, Airing Schedule, Trending & Explore, divider, Characters & VAs, Watch History.
  - **Bottom Widget:** **Visual Continue Watching** — up to 3 wide backdrop cards (`rounded-2xl`, `h-[106px]`) with anime artwork, dark scrim, circular Play/Resume button, frosted `EP X/Y • ZZ%` pill, and 3px Hanko Crimson progress bar.
- **Main Content Column (`flex-1 min-w-0 p-6`):**
  - **Top Utility Bar:**
    - Left cluster: **Format Dropdown** (`All / TV Series / Movie / OVA`) + **Search Bar** (`rounded-2xl`) with an **inline Filter Sliders button** (`⚙`) on the right edge that toggles/opens advanced filters.
    - Right cluster: **Surprise Me** (`✦`), **ID / EN** language pill switcher, and **Light / Dark** theme toggle.

### 4.2 Mobile & Tablet Shell (`< 1024px`)
- Sidebar collapses into a clean **Slide-Over Drawer** triggered from the top bar hamburger button (`aria-label`, Escape key closes, backdrop blur dismisses).
- Top bar stays sticky (`sticky top-0 z-30`) with search toggle/input + theme/language controls.
- Grid breakpoints:
  - `375px`: 2 columns for portrait anime cards (`gap-3.5`), 1 column for landscape/hero cards.
  - `768px`: 3 columns (`gap-4`).
  - `1024px`: 3–4 columns (`gap-5`).
  - `1440px`: 4–5 columns (`gap-5`).

---

## 5. Core Components Specification

### 5.1 Stacked Peek Hero Carousel (Home v2)
- Horizontal carousel layout featuring a primary cinematic card (`rounded-[26px] min-h-[340px] md:min-h-[370px] flex-1`) flanked by **1–2 peeking upcoming slides** on the right (`hidden xl:flex`) + top-right slide pagination dots (`● ○ ○ ○`).
- **Top of Primary Slide:** Frosted glass metadata pills (`24 min/ep`, `Adventure`, `Fantasy`, `TV • 2023`, `★ 9.31`).
- **Bottom of Primary Slide:**
  - Left: Circular solid-white **Play Trailer** button (`▶`) + bold anime title (`Outfit`) + subtitle (`Play official trailer • Studio`).
  - Right: Frosted `+ Watchlist` pill + circular **Favorite (`♡`)** button.

### 5.2 Interactive Genre Filter Strip (Home v2)
- Placed directly beneath the Hero Carousel for instant dashboard filtering without page reloads.
- Scrollable horizontal genre pills (`Trending`, `Action`, `Adventure`, `Comedy`, `Drama`, `Fantasy`, `Mystery`, `Sci-Fi`) + circular `<` `>` carousel/pagination arrows on the right.
- Active pill uses high-contrast inversion (`bg-white text-neutral-950` in Dark Mode; `bg-neutral-950 text-white` in Light Mode).

### 5.3 Anime Card (5-Column Portrait Grid — Standard Catalog)
- Clean borderless-feel portrait poster (`aspect-[3/4] rounded-[18px] overflow-hidden`) with subtle hover zoom (`scale-[1.03] duration-300`) and quick Watchlist bookmark button.
- Below poster: Bold title (`Outfit`, `line-clamp-1`) and compact `Year • ★ Score` line in `JetBrains Mono tabular-nums` (Amber star `#FBBF24` / `#D97706`), plus a subtle 3px progress bar if actively tracked in Watchlist.

### 5.3 Continue Watching / Landscape Card
- Used on Home ("Continue Watching") and Watchlist.
- Clean horizontal/landscape layout with thumbnail, title, status badge, episode counter (`EP 04 / 12`), inline `-` / `+` increment buttons, and a crisp `3px` crimson progress bar along the bottom edge.

### 5.4 Filter Bar (`/explore`)
- Clean horizontal control strip inside a `rounded-2xl` surface:
  - Genre selector (fetched/mapped from Jikan genres)
  - Status (`Airing`, `Complete`, `Upcoming`)
  - Type (`TV`, `Movie`, `OVA`, `ONA`)
  - Sort (`Score`, `Popularity`, `Newest`, `Favorites`)
  - Reset filters button + active filter chips
  - Clean numbered Pagination bar (`Previous`, page indicator, `Next`).

### 5.5 Anime Detail Page (`/anime/[id]`)
- **Cinematic Header:** Blurred/scrimmed backdrop banner with crisp foreground poster (`aspect-[3/4]`), Japanese + English title, score badge, rank/popularity chips, genres, and **Interactive Watchlist Control** (Status dropdown + Episode progress stepper + Favorite toggle).
- **Two-Column Body:**
  - Left/Main: Synopsis, **Embedded YouTube Trailer** (`aspect-video rounded-2xl`), **Characters & Voice Actors** grid (character portrait + role + Japanese VA), **Recommendations** horizontal/grid row.
  - Right/Info Panel: Clean key-value metadata card (Type, Episodes, Status, Aired, Season, Studios, Source, Duration, Rating).

---

## 6. Motion, Accessibility & Engineering Standards

- **Transitions:** Fast and purposeful (`150ms–250ms cubic-bezier(0.2, 0.8, 0.2, 1)`). Respect `@media (prefers-reduced-motion: reduce)` by disabling transforms/animations.
- **Keyboard & Focus:** Every button, link, tab, and input has a visible focus ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]`).
- **Touch & Pointer:** All interactive elements use `cursor-pointer` and minimum `40px` touch targets on mobile. Never hide essential actions behind hover-only states.
- **Next.js 16 Architecture:**
  - Server Components by default for all route pages (`page.tsx`) and Jikan API data fetching with `next: { revalidate }` caching & graceful rate-limit fallback handling.
  - Client Components (`'use client'`) pushed down to leaf interactive widgets (Sidebar drawer, Theme/Language context, Hero carousel controls, Watchlist/Episode tracker, Filter controls).
  - Images configured in `next.config.ts` (`cdn.myanimelist.net`, `img.youtube.com`) and rendered with `next/image`.
- **Client Persistence (`localStorage`):**
  - `kiroku_watchlist`: `{ [mal_id]: WatchlistItem }` (auto-migrates legacy `favorites` key if present so existing user data is preserved).
  - `kiroku_history`: recently viewed anime list (capped at 30 items).
  - `kiroku_theme`: `'light' | 'dark'` (initialized without flash via inline script or CSS class).
  - `kiroku_lang`: `'id' | 'en'`.

---

## 7. Pre-Delivery Quality Checklist

- [ ] Brand fully renamed from `MyAnime` / `my-anime` to **Kiroku** (`kiroku`) across UI, metadata, and `package.json`.
- [ ] Both **Light Mode** and **Dark Mode** verified with WCAG AA contrast (≥ 4.5:1) and zero visual glitches.
- [ ] **ID / EN** language toggle switches all navigation, headings, buttons, statuses, and empty states seamlessly.
- [ ] All 6 core feature pillars functional: Watchlist + Episode Progress, Advanced Explore Filters + Pagination, Rich Detail (Trailer + Characters + Recommendations), Airing Schedule (Mon–Sun), Characters + Surprise Me + History, and Mobile Responsive Drawer.
- [ ] Zero emoji icons; crisp `lucide-react` SVGs throughout.
- [ ] `npm run build` and `npm run lint` pass with zero errors.
