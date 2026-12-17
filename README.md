# Suit Yourself

A React/TypeScript frontend prototype for exploring a local tailoring-service experience, from discovering tailors to viewing booking and order-tracking screens.

## Prototype scope

The app currently registers 12 routes: Home, Find Tailors, Order Tracking, Booking Confirmation, Fabric Guide, Saree Reuse, For Tailors, About, Contact, FAQ, Privacy, and Terms. The interface also includes responsive layouts, language context, motion effects, and 3D hero scenes.

This repository contains the frontend experience, not a connected marketplace backend. Search, booking, and order-tracking screens should be treated as UI demonstrations; the repository does not establish live tailor availability, persisted bookings, or real order status.

## Technology

- React 18 and TypeScript
- Vite 5 and React Router
- Tailwind CSS
- Framer Motion and React Three Fiber / Three.js

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

To check the production build and lint the source:

```sh
npm run build
npm run lint
```

`npm run build` runs the TypeScript project build before creating the Vite bundle.

## Current limitations

- Frontend prototype only; no API, database, authentication, or payment integration is included.
- Build success and production deployment should be verified before describing the project as production-ready.
- Do not interpret example tailor, testimonial, booking, or tracking content as live service data.
