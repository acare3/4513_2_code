# Components

Shared UI primitives live in `src/components` and are reused across views to keep the storefront consistent.

## Files
- `Header.tsx`: Global navigation bar with brand mark, route links, cart summary, login/logout affordances, and a credits trigger.
- `Footer.tsx`: Footer navigation with quick links into key views and the credits modal entry point.
- `ProductCard.tsx`: Card layout for catalog items with pricing, inventory badges, favorite affordances, and add-to-cart controls.
- `Pagination.tsx`: Compact pagination controls for list views.
- `index.ts`: Barrel export for the component set.

Each component leans on Tailwind and DaisyUI styling tokens so the visual system stays cohesive across pages.
