# Fancy Pants Outfitters (Assignment 2)

## Overview
Fancy Pants Outfitters is a single-page apparel storefront and analytics experience built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **DaisyUI**. It lets shoppers browse curated men's and women's products, drill into individual items, manage a cart, and review a sales dashboard powered by Plotly visualizations. Mock account data and pre-seeded product feeds keep the experience self contained for local exploration.

---

## Features
- **Multi-view navigation** for home, curated women's and men's collections, a full catalog browser, a product detail view, a shopping cart, and an about page.
- **Authentication simulation** using bundled `accounts.json` records to demo logged-in flows without a backend.
- **Cart management** with quantity controls, totals, and lightweight persistence while browsing the catalog.
- **Sales dashboard** summarizing top performers, category trends, and gender mix with interactive Plotly charts.
- **Responsive, theme-aware UI** styled with Tailwind utilities and DaisyUI components for rapid prototyping.

---

## Technologies Used
- **React + TypeScript + Vite** for the application shell and state management.
- **Tailwind CSS** and **DaisyUI** for utility-first styling and themed components.
- **Plotly.js** with **react-plotly.js** bindings for data visualizations on the dashboard.
- **Node.js** tooling with **npm** scripts for development and builds.

---

## Project Structure
- `src/`: Application source organized into reusable components and view-level screens.
  - `components/`: Header, footer, pagination, and product card building blocks shared across views.
  - `views/`: Route-level experiences including catalog browsers, cart, dashboard, and auth screens.
  - `types.ts`: Shared TypeScript models for products, cart items, views, and account data.
  - `index.css`: Global theme tokens and Tailwind layer customizations.
- `accounts.json`: Seeded user records for the demo login flow.
- `data-pretty.json` / `data-minifed.json`: Product catalog feed backing browse and dashboard features.
- `img/`: Static assets referenced by the UI.
- `run_server`: Helper script for starting the development server in classroom environments.

---

## Credits & Tooling
- Styling combines **Tailwind CSS** utilities and **DaisyUI** components to ensure consistent, accessible patterns.
- Analytics visuals are powered by **Plotly.js** and the **react-plotly.js** bindings.
- Product photography is sourced from **Pixabay** courtesy of user [Pexels](https://pixabay.com/users/pexels-2286921/).
- Local authoring leveraged VS Code extensions to streamline styling workflows: **CSS Peak**, **Color Picker**, and **Biome**.

---

## Getting Started
1. Install dependencies: `npm install`.
2. Start the development server: `npm run dev` (served on `http://localhost:5173`).
3. Build for production: `npm run build`.
