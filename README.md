# 🎬 CineVault 2.0 — Premium Movie Discovery & Recommendation Platform

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **CineVault** is a modern, cinema-grade movie discovery and recommendation platform designed for film enthusiasts. Built with React 18, TypeScript, and Tailwind CSS, CineVault combines intelligent recommendation engines, mood-based discovery, and deep movie analytics with an ultra-wide cinematic layout.

---

## 📑 Table of Contents

- [Key Features](#-key-features)
- [Application Views & Navigation](#-application-views--navigation)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Deployment (Netlify)](#-deployment-netlify)
- [Color Palette & Design System](#-color-palette--design-system)
- [Responsive Layout & Browser Support](#-responsive-layout--browser-support)
- [Data Persistence & Privacy](#-data-persistence--privacy)
- [Troubleshooting & Resilience](#-troubleshooting--resilience)
- [Quick Verification Checklist](#-quick-verification-checklist)
- [Contributing](#-contributing)
- [Support & Repository Links](#-support--repository-links)
- [License](#-license)

---

## ✨ Key Features

### 🌟 1. Cinema-Grade Expansive Layout
- **Full Widescreen Experience**: Dynamically expands across monitors up to `1920px+` ultra-wide screens with balanced edge-to-edge padding.
- **Interactive Parallax Hero**: `Hero.tsx` renders a full-bleed spotlight banner with mouse-tracked parallax (automatically disabled when `prefers-reduced-motion` is enabled) and quick actions for trailer playback, watchlist, comparison, and details.
- **Dynamic Atmospheric Backdrop**: Hovering over movie cards smoothly transitions a blurred ambient backdrop (`hoveredBackdrop`) paired with subtle film-grain and radial glow layers.
- **High-Fidelity Visuals**: Features high-resolution movie posters and panoramic backdrops served via fast CDNs.
- **Fail-Safe Image Engine**: Built-in resilient image resolver with automatic SVG fallbacks to guarantee 100% render reliability without broken images or blank cards.

### 🎭 2. Mood-Driven Discovery
- Discover up to 6 curated matches tailored to your emotional state via `MoodSelector.tsx`:
  - 🧠 **Make Me Think** (Psychological thrillers & sci-fi puzzles)
  - 🔥 **Adrenaline** (High-octane action & spectacle)
  - 🧭 **Escape Reality** (Immersive worlds & epic adventures)
  - 😂 **Funny** (Comedies & feel-good favorites)
  - ❤️ **Romantic** (Love stories & heartfelt dramas)
  - 👻 **Scary** (Horror & suspense)
  - 😊 **Emotional** (Award-winning dramas & poignant stories)

### 🎲 3. "Surprise Me" Roulette
- Feeling indecisive? `SurpriseMeModal.tsx` runs an animated 20-step reel spin across your movie catalog to pick a random recommendation, with instant actions to re-spin, play the trailer, open details, or add to your watchlist.

### ⚖️ 4. Side-by-Side Movie Comparison Engine
- Compare up to **3 films** simultaneously in `ComparePage.tsx` with automatic winner highlights across:
  - IMDb/TMDB ratings & audience popularity
  - Runtime, release year, and director
  - Genre distribution & critical acclaim/awards

### 📂 5. Watchlist & Custom Curated Collections
- **Watchlist Tracker**: Easily save movies for later and mark them as watched with a single click.
- **Custom Collections**: Create and organize personalized shelves (e.g., *"Christopher Nolan Masterpieces"*, *"90s Nostalgia"*, *"Late Night Thrillers"*).
- **Zero-Friction Storage**: Instant persistence in `localStorage` — no sign-up or backend database required.

### 🧬 6. Movie DNA Profile & Taste Analytics
- Analyzes your watch history in `ProfilePage.tsx` to compute your unique cinema profile:
  - Genre DNA breakdown (`Sci-Fi`, `Drama`, `Thriller`, `Action`, and `Other`)
  - Total hours watched, personal ratings, achievements, and recent activity feed

### ⚡ 7. Instant Command Palette (`Ctrl + K` / `Cmd + K`)
- Global keyboard-driven spotlight search with arrow-key navigation and recent search quick-picks.
- Instantly filters up to 8 top matches across **titles**, **directors**, **cast members**, and **genres**.

### ⌨️ 8. Keyboard Shortcuts
| Shortcut | Action |
|---|---|
| `Ctrl + K` / `Cmd + K` | Open Command Palette search |
| `/` | Focus search bar immediately |
| `Esc` | Close search palette, modals, or details drawer |

### 🌐 9. Dual Data Architecture (Online & Offline Ready)
- **Zero-Setup Offline Mode**: Pre-loaded with 30 iconic, hand-curated movies (`MOCK_MOVIES`) with complete metadata, posters, and cast info.
- **Live TMDB Integration**: Plug in `VITE_TMDB_API_KEY` to query TMDB v3 via `src/services/movieService.ts`, where `transformTmdbMovie` normalizes credits, trailers, image URLs (`getTmdbImageUrl`), and mood tags (`deriveMoodsFromGenres`).

### 🎬 10. Integrated Trailer Player
- Watch trailers directly inside `TrailerPlayerModal.tsx` with autoplay YouTube embeds or open them externally via normalized YouTube watch links.

### 🎚️ 11. Advanced Filter & Sort Drawer
- Slide-over `FilterDrawer.tsx` with real-time match count, genre pills (`All`, `Sci-Fi`, `Action`, `Drama`, `Adventure`, `Crime`, `Comedy`, `Mystery`, `Animation`, `Horror`, `Romance`), minimum rating, maximum runtime, and release year range filters.

### 🧭 12. Floating Glass Navbar & Theme Switcher
- Sticky glassmorphic header (`Navbar.tsx`) with live counters for Watchlist and Compare, quick triggers for Command Search and Surprise Me, and a persistent light/dark theme toggle (`toggleTheme`).

### 🎞️ 13. Smooth Horizontal Movie Carousels
- Curated horizontal rails (`MovieCarousel.tsx`) with `±600px` smooth left/right scroll controls, category badges, subtitles, and quick navigation to the full Explore catalog.

---

## 🧭 Application Views & Navigation

| Tab Label | View ID | Page Component | Description |
|---|---|---|---|
| **Discover** | `home` | `HomePage.tsx` | Spotlight hero banner, mood selector, and curated horizontal movie rails |
| **Explore** | `explore` | `ExplorePage.tsx` | Full filterable catalog with genre, year, and rating controls |
| **Watchlist** | `watchlist` | `WatchlistPage.tsx` | Personal watchlist and watched film tracker |
| **Collections** | `collections` | `CollectionsPage.tsx` | Custom user-created movie shelves |
| **Compare** | `compare` | `ComparePage.tsx` | Side-by-side comparison across ratings, runtime, and box office |
| **Profile** | `profile` | `ProfilePage.tsx` | Movie DNA analytics, genre breakdown, and taste profile |

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool & Bundler** | [Vite 6](https://vitejs.dev/) |
| **Styling & Design System** | [Tailwind CSS 3.4](https://tailwindcss.com/) + `clsx` + `tailwind-merge` |
| **Iconography** | [Lucide React](https://lucide.dev/) |
| **Data & State Management** | React Context + Custom Hooks + `localStorage` |
| **API Integration** | [The Movie Database (TMDB) API v3](https://developer.themoviedb.org/docs) (Optional) |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version `18.0.0` or higher recommended)
- `npm` or `yarn` / `pnpm`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/raskassaikarthik07-droid/movierecommend.git
   cd movierecommend
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment (Optional)**:
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your TMDB API Key:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```

   | Variable | Required | Default / Fallback | Description |
   |---|---|---|---|
   | `VITE_TMDB_API_KEY` | No | Built-in 30+ movie catalog | TMDB v3 API key for live trending/search data |

4. **Launch the development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000` (configured in `vite.config.ts`, with `@` aliased to `./src`).

5. **Build & Preview for Production**:
   ```bash
   npm run build
   npm run preview
   ```
   `npm run build` runs TypeScript type-checking (`tsc`) followed by `vite build`, outputting static assets to `dist/`. Use `npm run preview` to verify the production bundle locally.

---

## 📁 Project Structure

```plaintext
movierecommend/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── CommandSearch.tsx    # Global Ctrl+K search palette
│   │   ├── FilterDrawer.tsx     # Advanced genre/year/rating filters
│   │   ├── Hero.tsx             # Full-width spotlight banner
│   │   ├── MobileNavbar.tsx     # Responsive mobile navigation bar
│   │   ├── MoodSelector.tsx     # Emotional mood filter grid
│   │   ├── MovieCard.tsx        # Movie card with hover effects & actions
│   │   ├── MovieCarousel.tsx    # Horizontal scroll movie rails
│   │   ├── MovieDetailsModal.tsx# Deep-dive specs, cast, & recommendations
│   │   ├── Navbar.tsx           # Top navigation with search & watchlist link
│   │   ├── SurpriseMeModal.tsx  # Roulette modal picker
│   │   ├── Toast.tsx            # Notification toast feedback
│   │   └── TrailerPlayerModal.tsx # Embedded trailer modal
│   ├── context/
│   │   └── AppContext.tsx       # Global state, watchlist & collections
│   ├── data/
│   │   └── mockMovies.ts        # 30+ curated movies with verified CDN assets
│   ├── pages/                   # Primary view pages
│   │   ├── HomePage.tsx         # Main landing & curated rails
│   │   ├── ExplorePage.tsx      # Filterable movie catalog
│   │   ├── WatchlistPage.tsx    # Saved & watched films
│   │   ├── CollectionsPage.tsx  # Custom user shelves
│   │   ├── ComparePage.tsx      # Side-by-side comparison tool
│   │   └── ProfilePage.tsx      # Movie DNA analytics & taste profile
│   ├── services/
│   │   └── movieService.ts      # Dual-engine service (TMDB API + Fallback)
│   ├── types/
│   │   └── index.ts             # TypeScript schemas & interfaces
│   ├── utils/
│   │   └── imageUtils.ts        # Resilient image URL resolver & SVG fallback
│   ├── App.tsx                  # Root layout & view switching
│   ├── index.css                # Tailwind custom base & utility layers
│   └── main.tsx                 # React application entry point
├── .env.example                 # Sample environment variables
├── index.html                   # HTML shell & font definitions
├── netlify.toml                 # Netlify build & SPA redirect config
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Custom theme colors (cinematic, gold, etc.)
└── vite.config.ts               # Vite configuration
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Type-checks with `tsc` and builds production assets into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally for verification |
| `npm run lint` | Runs ESLint across the project |

---

## ☁️ Deployment (Netlify)

This repository includes a pre-configured `netlify.toml` for single-page application (SPA) routing:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Redirects**: All routes (`/*`) rewrite to `/index.html` with status `200`.

If deploying with live TMDB data, add `VITE_TMDB_API_KEY` in your Netlify site's **Environment Variables** settings.

---

## 🎨 Color Palette & Design System

CineVault uses a custom-tailored dark cinematic palette defined in `tailwind.config.js`:
- **Cinematic Black & Obsidian**: `#07080B` (`cinematic-950`), `#0C0E14` (`cinematic-900`), `#11141E` (`cinematic-850`)
- **Cinema Gold**: `#E5A93C` (`gold-500`), `#FACC15` (`gold-400`) for ratings, badges, and highlights
- **Accent Tones**: Amber (`#E5A93C`), Crimson (`#E11D48`), Cyan (`#06B6D4`), and Purple (`#8B5CF6`)
- **Typography**: `Space Grotesk` for display headings and `Inter` for body UI

---

## 🖥️ Responsive Layout & Browser Support

- **Ultra-Wide Desktop (`1920px+`)**: Full-bleed hero banners, 5–7 column responsive grids, and symmetric edge padding (`px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16`).
- **Mobile & Tablet**: Dedicated bottom navigation (`MobileNavbar.tsx`) and touch-friendly horizontal movie carousels.
- **Supported Browsers**: Chrome, Edge, Firefox, and Safari (modern evergreen releases).

---

## 🔒 Data Persistence & Privacy

All personal library data is stored locally in your browser via `localStorage` — no account or external database is required:
- `cv_watchlist` — Saved movies to watch later
- `cv_favorites` — Favorited films
- `cv_watched` — Watched history
- `cv_ratings` — Personal movie ratings
- `cv_collections` — Custom user-created collections
- `cv_theme` — Theme preference

---

## 🛠️ Troubleshooting & Resilience

- **TMDB API Unreachable / No API Key**: If `VITE_TMDB_API_KEY` is omitted or the TMDB endpoint is blocked by your network/ISP, CineVault automatically falls back to its built-in 30+ movie dataset with verified CDN posters and backdrops.
- **Image Proxy & Fallback**: All movie posters and backdrops pass through `getSafeImageUrl` (`src/utils/imageUtils.ts`), which routes `image.tmdb.org` URLs via `images.weserv.nl` when needed and falls back to a curated cinema image if a URL is missing.
- **Resilient Trailer URLs**: `getYouTubeEmbedUrl` and `getYouTubeWatchUrl` normalize both raw YouTube video IDs and full `youtube.com` / `youtu.be` URLs.

---

## ✅ Quick Verification Checklist

Before opening a pull request or deploying:
1. Run `npm run build` to verify TypeScript compilation (`tsc`) and Vite bundling succeed cleanly.
2. Run `npm run lint` to confirm zero ESLint errors.
3. Run `npm run preview` and test `Ctrl + K` search, mood filtering, watchlist persistence, and widescreen responsiveness.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m "feat: add amazing feature"`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

---

## 🔗 Support & Repository Links

- **Repository**: [raskassaikarthik07-droid/movierecommend](https://github.com/raskassaikarthik07-droid/movierecommend)
- **Report a Bug / Request a Feature**: [Open an Issue](https://github.com/raskassaikarthik07-droid/movierecommend/issues)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
