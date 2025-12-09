import type { Product, ViewKey } from "../types";
import browseCollectionImg from "../../img/shoes.jpg";
import menCollectionImg from "../../img/blue_sweater.jpg";
import trendingSoftImg from "../../img/dress_clothing.jpg";
import womenCollectionImg from "../../img/women_closeup.jpg";
import { ProductCard } from "../components";

type HomeViewProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
  onSelectProduct: (productId: string) => void;
  onSelectTag: (tag: string) => void;
  onNavigateToView: (view: ViewKey) => void;
  isAdmin: boolean;
};

const StatCard = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div className="flex flex-col gap-1 rounded-xl border border-base-300 bg-base-100/90 p-4 shadow-sm">
    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary/80">
      {label}
    </span>
    <span className="text-2xl font-semibold text-base-content">{value}</span>
  </div>
);

const HomeView = ({
  products,
  loading,
  error,
  onSelectProduct,
  onSelectTag,
  onNavigateToView,
  isAdmin,
}: HomeViewProps) => {
  const womensCount = products.filter(
    (product) => product.gender === "womens"
  ).length;
  const mensCount = products.filter(
    (product) => product.gender === "mens"
  ).length;
  const topSeller = [...products].sort(
    (a, b) => b.sales.total - a.sales.total
  )[0];
  const trending = [...products]
    .sort((a, b) => b.sales.total - a.sales.total)
    .slice(0, 3);

  const topSellerImage = topSeller
    ? topSeller.gender === "womens"
      ? trendingSoftImg
      : topSeller.gender === "mens"
      ? menCollectionImg
      : browseCollectionImg
    : womenCollectionImg;

  const renderTag = (label: string, className: string) => (
    <button
      type="button"
      className={className}
      onClick={(event) => {
        event.stopPropagation();
        onSelectTag(label);
      }}
    >
      {label}
    </button>
  );

  return (
    <section className="space-y-8 pb-10">
      <div className="overflow-hidden rounded-3xl border border-base-300 bg-gradient-to-r from-base-100 via-primary/10 to-secondary/10 shadow-xl">
        <div
          className="relative isolate grid gap-10 bg-cover bg-center px-6 py-10 md:grid-cols-2 md:px-12 md:py-14"
          style={{
            backgroundImage: `linear-gradient(115deg, rgba(255,255,255,0.92) 55%, rgba(255,255,255,0.7)), url(${womenCollectionImg})`,
          }}
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              New season · Everyday wear
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-base-content md:text-4xl">
              Curated fashion finds for{" "}
              <span className="text-rotate align-middle">
                <span>
                  <span className="bg-teal-400 px-2 text-teal-800">trendsetters</span>
                  <span className="bg-red-400 px-2 text-red-800">workweek fits</span>
                  <span className="bg-blue-400 px-2 text-blue-800">night-out looks</span>
                </span>
              </span>
            </h1>
            <p className="text-lg font-semibold text-base-content">
              Fresh drops for you, your partner, and the whole crew.
            </p>
            <p className="max-w-xl text-base text-base-content/80">
              Curated essentials, modern silhouettes, and standout accessories
              picked from our live catalog. Shop confidently knowing every
              product here is in stock and ready to ship.
            </p>
          </div>

          {!loading && !error && topSeller && (
            <div className="relative overflow-hidden rounded-2xl border border-base-200 bg-base-100/85 p-6 backdrop-blur-sm shadow-lg">
              <div
                className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-secondary/30 blur-3xl"
                aria-hidden
              />
              <div className="absolute right-2 top-2 h-24 w-24 rounded-full border border-white/60 bg-white/60 shadow-inner" />
              <img
                src={topSellerImage}
                alt={topSeller.name}
                className="absolute right-4 top-4 h-24 w-24 rounded-full border-2 border-white object-cover shadow-lg"
              />
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/80">
                    Editor&apos;s pick
                  </p>
                  <h3 className="text-2xl font-semibold text-base-content">
                    {topSeller.name}
                  </h3>
                  <p className="text-sm text-base-content/70">
                    {topSeller.category}
                  </p>
                  <p className="text-sm text-base-content/80">
                    {topSeller.description}
                  </p>
                  {isAdmin && (
                    <div className="flex items-center gap-2 text-xs text-base-content/70">
                      {renderTag("Best seller", "badge badge-primary badge-sm")}
                      <span>{topSeller.sales.total.toLocaleString()} sold</span>
                    </div>
                  )}
                </div>

                <div className="text-right">
                                    <p className="text-lg font-semibold text-success mt-32">
                    ${topSeller.price.toFixed(2)}
                  </p>
                <button
                    type="button"
                    onClick={() => onSelectProduct(topSeller.id)}
                    className="btn btn-secondary btn-sm mt-3 rounded-full"
                  >View
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-base-content/80">
          <span
            className="loading loading-spinner loading-xl text-primary"
            aria-label="Loading products"
          />
          <span className="text-sm">Loading catalog…</span>
        </div>
      )}
      {error && <p className="text-sm text-error">{error}</p>}

      {!loading && !error && (
        <div className="space-y-4" id="collections">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                Collections
              </p>
              <h2 className="text-xl font-semibold text-base-content">
                Shop by vibe
              </h2>
            </div>
            <span className="text-sm text-base-content/70">
              Handpicked capsules for every day
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div
              className="group relative overflow-hidden rounded-2xl border border-base-300 bg-gradient-to-br from-primary/5 via-white to-base-100 p-5 shadow transition-transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-base-100 cursor-pointer"
              style={{
                backgroundImage: `linear-gradient(120deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75)), url(${womenCollectionImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="button"
              tabIndex={0}
              onClick={() => onNavigateToView("women")}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onNavigateToView("women");
                }
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-primary">
                    Women
                  </p>
                  <h3 className="text-lg font-semibold">Modern minimal</h3>
                  <p className="text-sm text-base-content/70">
                    Soft tones, relaxed tailoring, effortless layers.
                  </p>
                </div>
                {renderTag(
                  `${womensCount} styles`,
                  "badge badge-outline badge-lg whitespace-nowrap px-4 py-3"
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-base-content/70">
                {renderTag("Weekend", "badge badge-sm badge-secondary")}
                {renderTag("Office", "badge badge-sm badge-primary")}
                {renderTag("Night out", "badge badge-sm")}
              </div>
            </div>
            <div
              className="group relative overflow-hidden rounded-2xl border border-base-300 bg-gradient-to-br from-secondary/10 via-white to-base-100 p-5 shadow transition-transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-base-100 cursor-pointer"
              style={{
                backgroundImage: `linear-gradient(120deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75)), url(${menCollectionImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="button"
              tabIndex={0}
              onClick={() => onNavigateToView("men")}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onNavigateToView("men");
                }
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-secondary">
                    Men
                  </p>
                  <h3 className="text-lg font-semibold">Street to studio</h3>
                  <p className="text-sm text-base-content/70">
                    Performance-ready staples that still look polished.
                  </p>
                </div>
                {renderTag(
                  `${mensCount} styles`,
                  "badge badge-outline badge-lg whitespace-nowrap px-4 py-3"
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-base-content/70">
                {renderTag("Everyday", "badge badge-sm badge-primary")}
                {renderTag("Athletic", "badge badge-sm badge-secondary")}
                {renderTag("Layering", "badge badge-sm")}
              </div>
            </div>
            <div
              className="group relative overflow-hidden rounded-2xl border border-dashed border-primary/30 bg-white p-5 shadow transition-transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-base-100 cursor-pointer"
              style={{
                backgroundImage: `linear-gradient(120deg, rgba(255,255,255,0.94), rgba(255,255,255,0.82)), url(${browseCollectionImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              role="button"
              tabIndex={0}
              onClick={() => onNavigateToView("browse")}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onNavigateToView("browse");
                }
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-base-content/70">
                    Browse all
                  </p>
                  <h3 className="text-lg font-semibold">Build your own edit</h3>
                  <p className="text-sm text-base-content/70">
                    Filter by category, price, or popularity to find your match.
                  </p>
                </div>
                {renderTag(
                  `${products.length} total`,
                  "badge badge-outline badge-lg badge-primary whitespace-nowrap px-4 py-3"
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-base-content/70">
                {renderTag("Tops", "badge badge-sm")}
                {renderTag("Bottoms", "badge badge-sm")}
                {renderTag("Accessories", "badge badge-sm")}
                {renderTag("Footwear", "badge badge-sm")}
              </div>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && trending.length > 0 && (
        <div className="space-y-4" id="trending">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-secondary">
                Trending
              </p>
              <h2 className="text-xl font-semibold text-base-content">
                Most wanted this week
              </h2>
            </div>

            <span className="text-sm text-base-content/70">
              Popular picks, just for you
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {trending.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onSelectTag={onSelectTag}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default HomeView;
