# Landing Page Nimexx

A modern, high-performance landing page for **Nimexx**, built with Astro, Tailwind CSS, GSAP, and Lenis smooth scrolling.

## Features

- **Smooth Scroll & Motion**: Powered by [Lenis](https://lenis.darkroom.engineering/) and [GSAP](https://gsap.com/) for fluid animations and scroll-driven interactions.
- **Modular Astro Architecture**: Clean, component-based sections including `Hero`, `Marquee`, `Manifesto`, `Features`, `Showcase`, `Spotlight`, `Streaming`, `Catalog`, `Download`, `Faq`, and `Closing`.
- **Typography**: Self-hosted variable and serif fonts via `@fontsource-variable/inter-tight` and `@fontsource/instrument-serif`.
- **SEO & Deployment Ready**: Includes `@astrojs/sitemap` and `vercel.json` configuration.

## Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) & [Lenis](https://lenis.darkroom.engineering/)
- **Package Manager**: [pnpm](https://pnpm.io/)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm (`npm install -g pnpm`)

### Installation

```bash
pnpm install
```

### Development

Start the local development server at `http://localhost:3000`:

```bash
pnpm dev
```

### Build

Build the production site:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Project Structure

```text
├── public/          # Static assets
├── src/
│   ├── components/  # Landing page UI sections
│   ├── data/        # Structured content & data
│   ├── layouts/     # Page layouts
│   ├── pages/       # Route entry points (index.astro)
│   ├── scripts/     # Client-side scripts & animations
│   └── styles/      # Global stylesheets
├── astro.config.mjs
├── package.json
└── vercel.json
```
