# Source Overview

The `src` directory houses the TypeScript React application that powers Fancy Pants Outfitters. Components are composed into view-level screens, with shared types and styling configured alongside the Vite entry points.

## Key Files
- `main.tsx`: Vite entry that mounts the React app.
- `App.tsx`: Central coordinator for navigation, data loading, authentication simulation, cart state, and view rendering.
- `index.css`: Tailwind/DaisyUI base layers plus global theme tokens.
- `types.ts`: Domain models for products, sales metrics, accounts, and view configuration shared across the codebase.

## Subdirectories
- `components/`: Reusable UI building blocks (header, footer, pagination, product cards) consumed by multiple screens.
- `views/`: Route-level experiences such as browsing, product detail, shopping cart, analytics dashboard, login, and about content.

Tailwind and DaisyUI classnames are applied throughout to keep styling consistent, with Plotly charts imported where analytics visualizations are required.
