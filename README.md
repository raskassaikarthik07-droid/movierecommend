# 🎬 CineVault 2.0 — Premium Movie Discovery & Recommendation Platform

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **CineVault** is a modern, cinema-grade movie discovery and recommendation platform designed for film enthusiasts. Built with React 18, TypeScript, and Tailwind CSS, CineVault combines intelligent recommendation engines, mood-based discovery, and deep movie analytics with an ultra-wide cinematic layout.

---

## ✨ Key Features

### 🌟 1. Cinema-Grade Expansive Layout
- **Full Widescreen Experience**: Dynamically expands across monitors up to `1920px+` ultra-wide screens with balanced edge-to-edge padding.
- **High-Fidelity Visuals**: Features high-resolution movie posters and panoramic backdrops served via fast CDNs.
- **Fail-Safe Image Engine**: Built-in resilient image resolver with automatic SVG fallbacks to guarantee 100% render reliability without broken images or blank cards.

### 🎭 2. Mood-Driven Discovery
- Discover movies tailored to your emotional state:
  - ⚡ **Adrenaline Rush** (High-octane action & spectacle)
  - 🧠 **Mind-Bending** (Psychological thrillers & sci-fi puzzles)
  - ☀️ **Feel-Good Warmth** (Uplifting comedies & comfort films)
  - 💧 **Deep & Emotional** (Award-winning dramas & poignant stories)
  - 🌑 **Dark & Gritty** (Neo-noir, crime epics, & intense narratives)
  - 👻 **Spine-Chilling** (Horror & suspense)
  - 🎈 **Light & Fun** (Animated masterpieces & adventures)
  - 🏔️ **Epic Journey** (Grand-scale cinematic sagas)

### 🎲 3. "Surprise Me" Roulette
- Feeling indecisive? Spin the cinematic roulette wheel with customizable filters by genre, minimum IMDb rating, and decade to instantly pick your next watch.

### ⚖️ 4. Side-by-Side Movie Comparison Engine
- Compare any two films head-to-head across critical metrics:
  - IMDb ratings & audience popularity
  - Box office gross & production budget
  - Runtime, release year, and director
  - Genre distribution & award recognition

### 📂 5. Watchlist & Custom Curated Collections
- **Watchlist Tracker**: Easily save movies for later and mark them as watched with a single click.
- **Custom Collections**: Create and organize personalized shelves (e.g., *"Christopher Nolan Masterpieces"*, *"90s Nostalgia"*, *"Late Night Thrillers"*).
- **Zero-Friction Storage**: Instant persistence in `localStorage` — no sign-up or backend database required.

### 🧬 6. Movie DNA Profile & Taste Analytics
- Analyzes your watch history to compute your unique cinema profile:
  - Top genres & subgenres breakdown
  - Preferred release eras (Golden Age, 80s/90s classics, Modern era)
  - Average rating taste curve and watch statistics

### ⚡ 7. Instant Command Palette (`Ctrl + K` or `/`)
- Global keyboard-driven spotlight search.
- Filter through titles, cast members, directors, and genres in milliseconds.

### ⌨️ 8. Keyboard Shortcuts
| Shortcut | Action |
|---|---|
| `Ctrl + K` / `Cmd + K` | Open Command Palette search |
| `/` | Focus search bar immediately |
| `Esc` | Close search palette, modals, or details drawer |

### 🌐 9. Dual Data Architecture (Online & Offline Ready)
- **Zero-Setup Offline Mode**: Pre-loaded with 30 iconic, hand-curated movies with complete metadata, posters, and cast info.
- **Live TMDB Integration**: Plug in your TMDB API key to unlock millions of titles, live trailers, trending charts, and real-time box office data.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool & Bundler** | [Vite 6](https://vitejs.dev/) |
| **Styling & Design System** | [Tailwind CSS 3.4](https://tailwindcss.com/) with Custom Cinema Palette |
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
   > *Note: If no API key is provided, CineVault seamlessly operates in offline mode with its curated 30+ film catalog.*

4. **Launch the development server**:
   ```bash
   npm run dev
   ```
   Open your browser at:
   ```
   http://localhost:5173
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```
   The compiled static assets will be output to the `dist/` directory.

---

## 📁 Project Structure

```plaintext
movierecommend/
├── public/                 # Static assets & favicon
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── CommandSearch.tsx   # Global Ctrl+K search palette
│   │   ├── Footer.tsx          # Cinematic site footer
│   │   ├── Hero.tsx            # Full-width spotlight banner
│   │   ├── MoodSelector.tsx    # Emotional mood filter grid
│   │   ├── MovieCard.tsx       # Movie card with hover effects & actions
│   │   ├── MovieCarousel.tsx   # Horizontal scroll movie rails
│   │   ├── Navbar.tsx          # Top navigation with search & watchlist link
│   │   ├── SurpriseMeModal.tsx # Roulette modal picker
│   │   └── ...
│   ├── data/
│   │   └── mockMovies.ts   # 30+ curated movies with verified CDN assets
│   ├── pages/              # Primary view pages
│   │   ├── HomePage.tsx        # Main landing & curated rails
│   │   ├── ExplorePage.tsx     # Filterable movie catalog
│   │   ├── MovieDetailsPage.tsx# Deep-dive specs, cast, & recommendations
│   │   ├── WatchlistPage.tsx   # Saved films & Movie DNA analytics
│   │   ├── CollectionsPage.tsx # Custom user shelves
│   │   └── ComparePage.tsx     # Side-by-side comparison tool
│   ├── services/
│   │   └── movieService.ts # Dual-engine service (TMDB API + Fallback)
│   ├── types/
│   │   └── movie.ts        # TypeScript schemas & interfaces
│   ├── utils/
│   │   └── imageUtils.ts   # Resilient image URL resolver & SVG fallback
│   ├── App.tsx             # Root layout & routing logic
│   ├── index.css           # Tailwind custom base & utility layers
│   └── main.tsx            # React application entry point
├── .env.example            # Sample environment variables
├── index.html              # HTML shell & font definitions
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Custom theme colors (cinematic, gold, etc.)
└── vite.config.ts          # Vite configuration
```

---

## 🎨 Color Palette & Design System

CineVault uses a custom-tailored dark cinematic palette:
- **Cinematic Black & Obsidian**: `#05070a`, `#0a0d14`, `#10141f` (Deep OLED-friendly backgrounds)
- **Cinema Gold**: `#f59e0b`, `#fbbf24` (Accents, star ratings, and badges)
- **Atmospheric Glows**: Subtle radial gradient backdrops and backdrop blur layers

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
