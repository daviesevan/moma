# MOMA

A macOS-inspired interactive launchpad built with Next.js, Tailwind CSS, Framer Motion, and a custom Three.js shader background.

The app presents a cinematic desktop-style interface with:

- A live lock-screen style time display
- A glassmorphism dock with hover lift interactions
- An animated launchpad overlay with searchable app icons
- A dynamic GPU-rendered background using custom shader logic

## Preview

Run locally and open http://localhost:3000.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Three.js (`@react-three/fiber` is installed, though the background currently uses raw Three.js)
- Lucide React icons

## Project Structure

```text
src/
	app/
		layout.js           # Root layout + font setup
		page.js             # Main app shell and state wiring
		globals.css         # Global styles + theme vars
	components/
		DynamicBackground.js# Full-screen animated background layer
		color-blends.js     # Custom fragment shader + Three.js renderer
		TimeDisplay.js      # Live clock/date landing screen
		Launchpad.js        # Full-screen searchable app grid
		SearchBar.js        # Launchpad search input
		AppIcon.js          # Reusable app icon tile
		Dock.js             # Bottom dock with launchpad toggle
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open the app

Visit http://localhost:3000 in your browser.

## Available Scripts

```bash
npm run dev    # Start local dev server
npm run build  # Create production build
npm run start  # Run production server
npm run lint   # Run ESLint
```

## How It Works

- `src/app/page.js` controls top-level UI state:
  - `isOpen`: toggles launchpad visibility
  - `search`: search query text
  - `randomApps`: shuffled app list created on mount
- `Launchpad` filters app icons in real time from `search`.
- `Dock` toggles launchpad and renders quick-access icons.
- `DynamicBackground` mounts `ColorBends`, a custom shader scene that animates color fields and responds to pointer movement.

## Customization Guide

### Change app icons

Edit `APP_ICONS` and `DOCK_APPS` in `src/app/page.js`.

### Tune background behavior

Adjust shader props in `src/components/DynamicBackground.js`:

- `speed`
- `scale`
- `frequency`
- `warpStrength`
- `noise`
- `colors`

For deeper effects, modify GLSL in `src/components/color-blends.js`.

### Update metadata

Set app title and description in `src/app/layout.js` (`metadata` export).

## Notes

- Path alias `@/*` maps to `src/*` (see `jsconfig.json`).
- The default body font in `src/app/globals.css` currently overrides the Geist font stack set in `layout.js`. If you want Geist everywhere, replace the body font declaration accordingly.

## Deployment

This is a standard Next.js app and can be deployed on any platform that supports Node.js.

For Vercel:

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Deploy with default Next.js settings.
