# NaNu Construction Website

Responsive, bilingual (**English / हिंदी**) website for **NaNu Construction** (`182, K.L. Kydgunj, Prayagraj, Uttar Pradesh`). Built with React, TypeScript, Vite, and Tailwind CSS — focused on direct **Phone Call** (`9889585555` / `9670585555`) and **WhatsApp** enquiries with zero contact forms or backend dependencies.

## Features

- Direct **Call** & **WhatsApp** conversion actions throughout the page and in a mobile sticky bottom bar
- Floating **WhatsApp Quick Chat** widget with one-tap topics and optional message composer
- Smooth **English / हिंदी** language toggle (persisted in `localStorage`)
- Smooth slide-in mobile navigation drawer with large tap targets
- Unique scroll-triggered reveal animations for each section (respecting `prefers-reduced-motion`)
- Filterable project showcase with clearly labeled representative architectural drawings
- Demo ratings & homeowner feedback slider (clearly labeled as sample preview data)
- Accessible FAQ accordion and LocalBusiness / GeneralContractor / FAQPage JSON-LD schema

## Deploy to Vercel from GitHub

No environment variables or backend services are required.

1. Push this repository to **GitHub**.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Vercel will auto-detect **Vite** via `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

## Local Development

```bash
npm install
npm run dev
```

To test the production build locally:

```bash
npm run lint
npm run build
npm run preview
```

## Before Publishing Checklist

- Replace demo proof counters (`[X]+`) with verified counts in `src/data/translations.ts`
- Replace representative SVG drawings with real completed project photos and details
- Replace demo ratings and sample homeowner testimonials in `src/data/translations.ts`
- Add real business hours (`[Add business hours]`) and live Google Maps iframe embed URL in `src/components/ContactSection.tsx`
- Review and update the Privacy Policy and Terms placeholder text in `src/data/translations.ts`
- Update `og:url` / canonical URL in `index.html` once your custom domain is connected
