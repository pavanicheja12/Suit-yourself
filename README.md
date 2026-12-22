# SUIT YOURSELF

**A responsive fashion-tech prototype for discovering local tailoring services.**

![React](https://img.shields.io/badge/React-18-191919?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## PROJECT OVERVIEW

Suit Yourself explores how a customer might discover a local tailor, compare fabric options, begin a booking, and follow an order. The repository is a frontend prototype for evaluating the service journey rather than a connected tailoring marketplace.

**Status:** Frontend prototype
**Primary direction:** UI/UX, service discovery, responsive frontend

## DESIGN / PRODUCT THINKING

The experience is organized around three user goals:

- Find a relevant tailoring service.
- Understand fabric and customization options.
- Move from discovery toward a clear next step.

Key flows include tailored home discovery, tailor profiles, booking confirmation, fabric guidance, saree reuse, order tracking, and explanatory business/support pages.

The repository includes language context, motion effects, responsive layouts, and three-dimensional hero scenes. Live tailor availability, persisted bookings, payment, and order state are intentionally not represented as real functionality.

## FEATURES

### Implemented

- 12 registered application routes.
- Responsive home, discovery, profile, booking, and tracking views.
- Language context and tailored page navigation.
- Fabric, saree reuse, tailor business, FAQ, privacy, and terms sections.
- Framer Motion interactions and React Three Fiber / Three.js scenes.

### Not included

- Marketplace API or database.
- Authentication or real tailor accounts.
- Persisted bookings and live order tracking.
- Payment processing.

## TECHNOLOGY

| Area | Technology |
|---|---|
| Frontend | React 18, TypeScript |
| Routing | React Router |
| Build | Vite |
| Styling | Tailwind CSS |
| Motion | Framer Motion |
| 3D | React Three Fiber, Three.js |

## ARCHITECTURE

```mermaid
flowchart LR
  A[User] --> B[React Pages]
  B --> C[Shared Components]
  B --> D[Language Context]
  B --> E[Routing]
  C --> F[Responsive UI]
  E --> G[Prototype Screens]
```

## INSTALLATION

Prerequisites: Node.js and npm.

```sh
npm install
npm run dev
```

Validation:

```sh
npm run build
npm run lint
```

## PROJECT STATUS

**Prototype**

This is a polished interface demonstration, not a production marketplace or a verified live tailoring service.

## LEARNINGS AND FUTURE IMPROVEMENTS

- Improve a service journey across discovery, comparison, and confirmation.
- Add backend-connected tailor, booking, inventory, and order data only when it is implemented.
- Test the experience with users and refine route structure and information density.
- Replace sample content and add verified screenshots for a launch-ready portfolio case study.

## CREDITS AND LICENSE

Built with React, Vite, Tailwind CSS, Framer Motion, React Three Fiber, and Three.js. No repository license is currently present; third-party dependency licenses remain governed by their own terms.
