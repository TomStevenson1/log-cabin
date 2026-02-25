# Palisade Retreat Demo Site

A warm, premium-feeling Next.js demo website for a family cabin rental near Silver Bay / Palisade Head.

## Stack
- Next.js 14 (App Router + TypeScript)
- Tailwind CSS
- shadcn-style UI components (Radix + custom wrappers)
- Framer Motion
- lucide-react icons
- Sonner toast notifications

## Quick Start
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

## Routes
- `/` Home
- `/gallery` Gallery + lightbox
- `/location` Map + attractions
- `/book` Calendar + pricing + inquiry form

## Content Editing
Main content lives in:
- `src/content/site.ts` (cabin name, hero copy, testimonials, FAQs, attractions, gallery metadata)

Primary UI sections/components:
- `src/components/sections/*`
- `src/components/booking/*`
- `src/components/media/*`
- `src/components/layout/*`

Theme/styling knobs:
- `src/app/globals.css` (color tokens + texture)
- `tailwind.config.ts` (design tokens, fonts, shadows)

## Notes
- Booking flow is demo-only (inquiry form with validation + success state)
- Images currently use Unsplash URLs configured in `next.config.ts`
