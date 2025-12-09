# Views

The `views` directory contains route-level screens that assemble components and domain logic into complete experiences.

## Files
- `HomeView.tsx`: Landing page with featured products and brand overview.
- `WomenView.tsx` / `MenView.tsx`: Curated category pages filtering the catalog for gender-specific assortments.
- `BrowseView.tsx`: Full catalog browser with filtering, sorting, and pagination.
- `SingleProductView.tsx`: Detailed product page with gallery, specs, sales stats, and add-to-cart controls.
- `ShoppingCartView.tsx`: Cart management experience with quantity updates, removal, and order summary.
- `SalesDashboardView.tsx`: Analytics dashboard visualizing top products, category performance, and gender mix using Plotly charts.
- `LoginView.tsx`: Mock authentication flow using seeded account records for demo purposes.
- `AboutView.tsx`: Brand story, values, and customer assurance messaging.
- `MenWomenEntryView.tsx`: Split CTA for quickly entering women's or men's collections.
- `index.ts`: Barrel export for all view modules.

These screens rely on shared styling tokens plus Plotly integrations where analytics are shown, aligning with the credits surfaced in the modal dialog.
