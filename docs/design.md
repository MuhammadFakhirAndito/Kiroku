# Kiroku (記録) — Design System & UI/UX Specification

> **Brand:** Kiroku (`KirokuAnime`) — *Modern Anime Archive & Tracker*  
> **Design Philosophy:** Editorial Minimalism meets Modern Streaming Shell (**Anti-Slop**)  
> **Modes:** Light Mode (Default Editorial) & Dark Mode (Obsidian Matte)  
> **Localization:** Bilingual — Bahasa Indonesia (`ID`) & English (`EN`)

---

## 1. Brand Identity & Aesthetic Direction

**Kiroku (記録)** means *"record / archive / chronicle"* in Japanese. Instead of generic dark-neon anime templates, Kiroku adopts a calm, high-contrast, editorial streaming aesthetic inspired by tactile Japanese print/stamps (*hanko*) and modern media platforms (Apple TV+, MUBI, Letterboxd):

- **Floating App Shell:** A softly framed canvas with a floating left sidebar (`rounded-3xl`) for navigation and a compact *Continue Watching* widget, paired with a top utility bar (search, quick filter pills, Surprise Me, language switcher, theme toggle).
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

### 2.2 Dark Mode (Obsidian Matte)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0B0C10` | Outer application backdrop (deep matte obsidian, zero blue cast) |
| `--bg-surface` | `#13151B` | Floating sidebar, cards, modals, search input |
| `--bg-surface-muted` | `#1C1F28` | Subtle hover fills, secondary chips, skeleton loaders |
| `--bg-surface-elevated` | `#181B23` | Dropdowns, popovers, mobile drawer |
| `--text-primary` | `#F4F5F7` | Headings, anime titles, active labels (`16.8:1` on `#13151B`) |
| `--text-secondary` | `#A1A7B5` | Descriptions, metadata, nav items (`7.2:1` on `#13151B`) |
| `--text-muted` | `#7A8191` | Captions, placeholders, timestamps (`4.6:1` on `#13151B`) |
| `--border-subtle` | `#232734` | 1px hairlines, dividers, card outlines |
| `--border-strong` | `#32384A` | Focused borders, active input borders |
| `--accent` | `#E11D48` | Luminous Hanko Crimson (calibrated for dark surfaces) |
| `--accent-hover` | `#F43F5E` | Accent hover state on dark surfaces |
| `--accent-soft` | `rgba(225, 29, 72, 0.14)` | Subtle crimson tint for active nav item |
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
- Outer canvas padding: `p-3 lg:p-5` (`max-w-[1600px] mx-auto`).
- **Floating Left Sidebar (`w-[252px] shrink-0`):**
  - Sticky (`sticky top-5 h-[calc(100vh-2.5rem)]`), `rounded-3xl`, `bg-[var(--bg-surface)]`, `border border-[var(--border-subtle)]`.
  - **Top:** Kiroku logo mark (minimal crimson square *hanko* seal with `記` + **KIROKU** wordmark).
  - **Primary Nav:** Home, Explore, Schedule, Characters, Watchlist, History.
  - Active item style: crimson icon + bold crimson label + subtle 6px crimson dot on the right (matching the clean editorial reference).
  - **Bottom Widget:** Compact **Continue Watching** list (up to 3 active `Watching` anime with tiny thumbnail, title, `EP X/Y`, and quick `+1` button).
- **Main Content Column (`flex-1 min-w-0`):**
  - **Top Utility Bar:**
    - Rounded pill Search input (`rounded-full`, instant submit to `/search?q=...` + clear button).
    - Horizontal Quick Filter Pills (scrollable on smaller screens; active pill uses solid `bg-[var(--accent)] text-white`).
    - Right utility cluster: **Surprise Me** (dice/shuffle icon button), **ID / EN** language toggle pill, and **Light / Dark** theme toggle button.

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

### 5.1 Hero Showcase Carousel (Home)
- Full-bleed rounded container (`rounded-3xl overflow-hidden min-h-[360px] md:min-h-[430px]`).
- Background: High-res anime artwork with `object-cover` + directional dark scrim (`bg-gradient-to-r from-black/90 via-black/55 to-black/15`).
- Top-left frosted badge: `Trending Now` (with flame/spark icon, no emoji).
- Content block (left-aligned, `max-w-xl`):
  - Large uppercase/bold title (`Outfit`).
  - Metadata row: `Year • Episodes • ★ Score / 10 • Genres`.
  - 2-line clamped synopsis (`text-white/80`).
  - Action row:
    - Primary CTA: **High-contrast solid white pill** (`bg-white text-neutral-950 hover:bg-neutral-100 rounded-full px-6 py-2.5 font-semibold`) → *"View Details / Lihat Detail"*.
    - Secondary CTA: **Frosted dark glass pill** (`bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/15 rounded-full px-5 py-2.5`) → *"+ Watchlist"*.
- Right-edge vertical carousel controls: stacked circular Prev (`↑`) and Next (`↓`) buttons + slide indicator dots (`1/5`).

### 5.2 Anime Card (Portrait Grid — Standard Catalog)
- Aspect ratio `3:4` (`aspect-[3/4]`) rounded poster (`rounded-2xl overflow-hidden`) inside a clean card surface.
- Top-left subtle glass badge: Score (`★ 8.7`) in `font-mono tabular-nums`.
- Top-right quick-action button: Bookmark / Watchlist status icon (`cursor-pointer`, `min-h-[36px] min-w-[36px]`).
- Below poster: Title (`line-clamp-2`), compact metadata row (`TV • 12 eps • 2026`), and if in Watchlist, a subtle status pill + 3px crimson progress bar (`w-[X%]`).
- Hover interaction: subtle image zoom (`scale-[1.03] duration-300 ease-out`) and border emphasis (`hover:border-[var(--border-strong)]`)—no layout shift, no garish glow.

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
