# Kiroku (記録) — Modern Anime Archive & Tracker

> A modern anime discovery archive and personal tracker crafted with an editorial, anti-slop UI philosophy. Powered by **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and the **AniList GraphQL API**.

![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![AniList GraphQL](https://img.shields.io/badge/API-AniList_GraphQL-02A9FF?style=flat-square&logo=anilist&logoColor=white)

---

## Overview

**Kiroku (記録)** means *"record / chronicle / archive"* in Japanese. Built as an alternative to cluttered neon streaming templates, Kiroku pairs a calm editorial streaming layout with responsive interactivity:

- **Dual Theme System:** **Deep Slate Cinema** (`#0E1518` / `#141D21` / `#959CA3` / `#F9F8FF`) for Dark Mode and **Editorial Off-White** (`#F3F4F6` / `#FFFFFF` / `#111318`) for Light Mode, accented by **Hanko Crimson** (`#D91E36` / `#E11D48`).
- **Bilingual Support (`ID / EN`):** Instant language switching between Bahasa Indonesia and English with persistent `localStorage` preferences.
- **Custom Brand & Iconography:** Custom **Torii Hanko Seal** vector logo & SVG favicon paired with a crisp SVG icon system adapted from `thesvg.org`, automatically inheriting theme tokens.

Full visual tokens, typography pairings (`Outfit` + `Plus Jakarta Sans` with `tabular-nums`), and component specifications are documented in [`docs/design.md`](./docs/design.md).

---

## Features

- **V2 Interactive Dashboard Shell:** Docked left sidebar with navigation & *Continue Watching* cards, mobile slide-over drawer, and full-width top utility bar (format selector, search bar with inline filter trigger, *Surprise Me*, `ID | EN` switcher, and `Dark / Light` toggle).
- **3D Symmetric Coverflow Hero Carousel & Trailer Modal:** Pure GPU-accelerated 3D perspective coverflow with HD widescreen AniList banners, drag/swipe gestures, hover-pausing autoplay, quick Watchlist/Favorite actions, and inline YouTube trailer playback.
- **Instant Genre Filter Strip:** Scrollable genre pills (`Trending`, `Action`, `Adventure`, `Comedy`, `Drama`, `Fantasy`, `Mystery`, `Romance`, `Sci-Fi`, `Slice of Life`, `Supernatural`) backed by `/api/anime` with client-side caching and skeleton loaders.
- **Clean 5-Column Portrait Grid:** Responsive `3:4` anime cards with quick-favorite actions, `tabular-nums` year & score metadata, and AniList GraphQL integration.
- **Watchlist, Episode Progress & History (`/watchlist`, `/history`):** Track `Watching`, `Completed`, `Plan to Watch`, and `Dropped` statuses with inline `− / +` episode steppers, live visual *Continue Watching* cards in the sidebar, automatic legacy favorites migration, and visit history.
- **Advanced Explore & Filtering (`/explore`):** URL-driven multi-filter discovery by keyword, genre, season, release year, airing status, format (`TV/Movie/OVA/ONA`), sort order, active filter chips, and pagination.
- **Rich Anime Detail Page (`/anime/[id]`):** Cinematic banner, inline Watchlist & episode stepper controls, click-to-play YouTube trailer embed, Characters & Japanese Voice Actors (Seiyuu) grid, production metadata, and similar recommendations.
- **Daily Airing Schedule, Character Explorer & Surprise Me (`/schedule`, `/characters`, `/random`):** Mon–Sun weekly airing tabs converted to local time, searchable popular character directory, and instant random anime discovery.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Server Components, Turbopack) |
| **UI & Styling** | React 19, Tailwind CSS v4, CSS Custom Properties |
| **Language** | TypeScript 5 |
| **Typography** | `Outfit` & `Plus Jakarta Sans` (`tabular-nums`) via `next/font/google` |
| **Data Source** | AniList GraphQL API v2 (`https://graphql.anilist.co`) |
| **Persistence** | Client `localStorage` via React 19 `useSyncExternalStore` |

---

## Project Structure

```text
├── app/
│   ├── api/anime/          # Server route handler for interactive genre & catalog queries
│   ├── anime/[id]/         # Rich anime detail page (trailer, characters, VAs, recommendations)
│   ├── characters/         # Searchable character directory & pagination
│   ├── explore/            # Advanced multi-filter discovery (genre, season, year, status, sort)
│   ├── favorites/          # Watchlist filtered to Favorites
│   ├── history/            # Recently viewed anime history
│   ├── random/             # Surprise Me random anime redirector
│   ├── schedule/           # Daily airing schedule (Mon–Sun in local time)
│   ├── search/             # Redirects search queries seamlessly to /explore
│   ├── watchlist/          # Watchlist & episode progress tracker
│   ├── icon.svg            # Custom Torii Hanko Seal SVG favicon
│   ├── globals.css         # Dual-theme V2 CSS tokens & Tailwind v4 theme
│   ├── layout.tsx          # Root layout, Outfit & Plus Jakarta Sans fonts, anti-FOUC script
│   └── page.tsx            # Interactive V2 Home Dashboard
├── components/
│   ├── anime/              # V2 portrait card, rich detail view & auto history recorder
│   ├── characters/         # Character explorer client grid & pagination
│   ├── explore/            # Multi-filter control bar, active chips & pagination
│   ├── home/               # 3D Coverflow Hero Carousel & Interactive Genre Strip
│   ├── icons/              # Kiroku Torii logo & custom SVG icon set (thesvg.org)
│   ├── layout/             # AppShell, Docked Sidebar, Mobile Drawer & TopBar
│   ├── providers/          # Theme, Bilingual (ID/EN) & Watchlist/History hooks
│   ├── schedule/           # Weekly Mon–Sun airing schedule view
│   └── watchlist/          # Watchlist tabs, status selector & episode steppers
├── docs/
│   └── design.md           # Kiroku V2 Design System & UI/UX Specification
├── lib/
│   ├── i18n.ts             # Bilingual ID/EN translation dictionary
│   └── watchlist.ts        # Watchlist & History localStorage store + legacy migration
├── services/
│   └── anime.ts            # AniList GraphQL client, mappers & typed queries
└── types/
    └── watchlist.ts        # Watchlist & History TypeScript models
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm (or pnpm / yarn / bun)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/MuhammadFakhirAndito/anime-hub.git
cd anime-hub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint across the project |

---

## License

This project is open source and available for personal and educational use. Anime metadata and artwork are provided by the [AniList API](https://anilist.co).
