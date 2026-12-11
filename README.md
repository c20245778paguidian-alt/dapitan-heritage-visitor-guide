# Dapitan Heritage & Visitor Guide

A four-page cultural heritage, tourism, and festival guide to Dapitan City, Zamboanga del Norte. Built with Astro, Tailwind CSS, and GSAP.

## Routes

- `/` — destination overview and featured landmarks and events
- `/landmarks/` — heritage sites and natural attractions
- `/festivals/` — annual events, etiquette, and travel tips
- `/visit/` — transport and planning information, plus the visitor inquiry form

## Development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it locally with `npm run preview`.

## Visitor inquiry form

The form opens a message in the visitor’s email app. Configure the verified tourism desk email as `PUBLIC_TOURISM_EMAIL` in a local `.env` file and in the Vercel project’s environment variables before building. Until configured, the form clearly reports that it has not sent the message.

## Vercel

Import the GitHub repository into Vercel and use the default Astro build settings (`npm run build`, output directory `dist`). Set `PUBLIC_TOURISM_EMAIL` in the project’s environment variables before deploying to enable inquiry preparation.

Landmark photos are currently loaded from remote image URLs. Confirm event schedules, opening hours, and visitor access with local offices before travel.
