# SocialSect Website

Production website for SocialSect — a digital growth partner.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (subtle scroll reveals)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Site Structure

| Section | Routes |
|---------|--------|
| Home | `/` |
| Services | `/services`, `/services/[slug]` (5 services) |
| Industries | `/industries`, `/industries/[slug]` (17 industries) |
| Portfolio | `/portfolio`, `/portfolio/[slug]` (8 projects) |
| About | `/about` |
| Blog | `/blog`, `/blog/[slug]` |
| Contact | `/contact` |

## Design System

- **Headlines:** Newsreader
- **Body:** Inter
- **Primary:** `#695AF2`
- **Charcoal:** `#1A1C1D`
- **Surface:** `#F9F9FB`

Components live in `src/components/`. Content data lives in `src/lib/data/`.
