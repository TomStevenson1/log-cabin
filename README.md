# Palisade Retreat Demo Site

A warm, premium-feeling direct-booking demo for a family cabin rental near Silver Bay / Palisade Head on Minnesota's North Shore.

## Quick start

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Routes

- `/` Home landing page
- `/gallery` Photo gallery + lightbox
- `/location` Map + nearby attractions
- `/book` Availability, pricing, and inquiry form

## Where to edit content

- Main site copy/data: `src/content/site.ts`
- Home sections: `src/app/page.tsx`
- Booking page layout: `src/app/book/page.tsx`
- Location page details: `src/app/location/page.tsx`
- Gallery behavior: `src/components/media/image-gallery-grid.tsx`

## UI + styling

- Tailwind theme and warm color palette: `tailwind.config.ts` and `src/app/globals.css`
- Reusable UI primitives: `src/components/ui/*`
- Reusable page components: `src/components/*`

## Notes

- Inquiry form is demo-only (client-side validation + success state via toast).
- Images are Unsplash placeholders for quick prototyping.
