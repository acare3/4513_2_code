import type { Layout, PlotData } from "plotly.js";
import Plot from "react-plotly.js";
import { useEffect, useMemo, useState } from "react";
import type { Product, ProductColor } from "../types";
import { ProductCard } from "../components";
import dressImg from "../../img/dress_clothing.jpg";
import jewelryNecklaceImg from "../../img/jewlery_necklace.jpg";
import jewelryRingImg from "../../img/jewlery_ring.jpg";
import manSuitImg from "../../img/man_in_suit.jpg";
import shoesImg from "../../img/shoes.jpg";
import sweaterImg from "../../img/blue_sweater.jpg";
import womenCloseupImg from "../../img/women_closeup.jpg";
import yogaImg from "../../img/women_doing_yoga.jpg";

type SingleProductViewProps = {
  product: Product | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
  backLabel: string;
  onNavigateToView: (
    view: "home" | "women" | "men" | "browse",
    tag?: string
  ) => void;
  onSelectTag: (tag: string) => void;
  onSelectProduct: (productId: string) => void;
  products: Product[];
  onAddToCart: (
    productId: string,
    size: string,
    color: ProductColor,
    quantity?: number
  ) => void;
  isAdmin: boolean;
};

type BreadcrumbView = "home" | "women" | "men" | "browse";

const adminChartLayout: Partial<Layout> = {
  margin: { t: 40, b: 40, l: 48, r: 12 },
  paper_bgcolor: "transparent",
  plot_bgcolor: "transparent",
  font: { color: "#111827" },
  legend: { orientation: "h" },
};

const SingleProductView = ({
  product,
  loading,
  error,
  onBack,
  backLabel,
  onNavigateToView,
  onSelectTag,
  onSelectProduct,
  products,
  onAddToCart,
  isAdmin,
}: SingleProductViewProps) => {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [showSalesDrawer, setShowSalesDrawer] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? "One Size");
      setSelectedColor(
        product.color.length === 1 ? product.color[0] : null
      );
      setQuantity(1);
    }
    setShowSalesDrawer(false);
  }, [product]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product?.id]);

  if (loading) {
    return <p className="text-sm text-neutral/80">Loading product…</p>;
  }

  if (error) {
    return <p className="text-sm text-red-300">{error}</p>;
  }

  if (!product) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-neutral/80">
          Select a product from Browse, Women, or Men to view details.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="btn btn-secondary btn-sm font-semibold normal-case rounded-full text-base-100 shadow-sm"
        >
          {backLabel}
        </button>
      </div>
    );
  }

  const hasSingleColor = product.color.length === 1;

  const genderLabel: Record<Product["gender"], string> = {
    mens: "Men",
    womens: "Women",
    unisex: "Unisex",
  };

  const genderCrumbView: BreadcrumbView =
    product.gender === "womens"
      ? "women"
      : product.gender === "mens"
      ? "men"
      : "browse";

  const heroImageByGender: Record<Product["gender"], string> = {
    womens: womenCloseupImg,
    mens: manSuitImg,
    unisex: jewelryNecklaceImg,
  };

  const galleryImagesByGender: Record<
    Product["gender"],
    { src: string; alt: string }[]
  > = {
    womens: [
      { src: dressImg, alt: "Draped dress" },
      { src: yogaImg, alt: "Woman practicing yoga" },
    ],
    mens: [
      { src: sweaterImg, alt: "Layered knitwear" },
      { src: shoesImg, alt: "Footwear detail" },
    ],
    unisex: [
      { src: jewelryRingImg, alt: "Statement ring" },
      { src: jewelryNecklaceImg, alt: "Layered necklace" },
    ],
  };

  const breadcrumbs: {
    label: string;
    view: BreadcrumbView | null;
    tag?: string;
  }[] = [
    { label: "Home", view: "home" },
    {
      label: genderLabel[product.gender],
      view: genderCrumbView,
      tag: genderCrumbView === "browse" ? genderLabel[product.gender] : undefined,
    },
    { label: product.category, view: "browse", tag: product.category },
    { label: product.name, view: null },
  ];

  const revenue = product.sales.total * product.price;
  const domesticRevenue = product.sales.domestic * product.price;
  const internationalRevenue = product.sales.international * product.price;
  const domesticCost = product.sales.domestic * product.cost;
  const internationalCost = product.sales.international * product.cost;
  const domesticGrossProfit = domesticRevenue - domesticCost;
  const internationalGrossProfit = internationalRevenue - internationalCost;
  const totalCost = domesticCost + internationalCost;
  const grossProfit = revenue - totalCost;

  const channelLabels = ["Domestic", "International", "Total"];

  const profitBreakdown: Partial<PlotData>[] = [
    {
      type: "bar",
      name: "Revenue",
      marker: { color: "#22c55e" },
      x: channelLabels,
      y: [domesticRevenue, internationalRevenue, revenue],
      hovertemplate: "%{x}: %{y:$,.2f}<extra></extra>",
    },
    {
      type: "bar",
      name: "Cost",
      marker: { color: "#f59e0b" },
      x: channelLabels,
      y: [domesticCost, internationalCost, totalCost],
      hovertemplate: "%{x}: %{y:$,.2f}<extra></extra>",
    },
    {
      type: "bar",
      name: "Gross profit",
      marker: { color: "#0ea5e9" },
      x: channelLabels,
      y: [domesticGrossProfit, internationalGrossProfit, grossProfit],
      hovertemplate: "%{x}: %{y:$,.2f}<extra></extra>",
    },
  ];

  const channelMix: Partial<PlotData> = {
    type: "pie",
    hole: 0.45,
    labels: ["Domestic", "International"],
    values: [product.sales.domestic, product.sales.international],
    marker: { colors: ["#22c55e", "#0ea5e9"] },
    hovertemplate: "%{label}: %{value} orders<extra></extra>",
  };

  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

  const relatedProducts = useMemo(() => {
    const matchingProducts = products.filter(
      (item) =>
        item.id !== product.id &&
        item.gender === product.gender &&
        item.category === product.category
    );

    return matchingProducts
      .map((item) => ({ item, sortKey: Math.random() }))
      .sort((a, b) => a.sortKey - b.sortKey)
      .slice(0, 3)
      .map(({ item }) => item);
  }, [product, products]);

  return (
    <section className="space-y-3 text-neutral/90">
      <nav
        aria-label="Breadcrumb"
        className="breadcrumbs text-sm text-neutral/70"
      >
        <ul>
          {breadcrumbs.map((crumb) => {
            if (!crumb.view) {
              return <li key={crumb.label}>{crumb.label}</li>;
            }

            const targetView = crumb.view;
            const targetTag = crumb.tag;

            return (
              <li key={crumb.label}>
                <button
                  type="button"
                  onClick={() => onNavigateToView(targetView, targetTag)}
                  className="btn btn-link btn-xs px-0 text-neutral/80"
                >
                  {crumb.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-primary">
            Single Product
          </p>
          <h2 className="text-2xl font-semibold text-neutral">
            {product.name}
          </h2>
          <p className="text-sm text-neutral/80">{product.category}</p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="btn btn-secondary btn-sm font-semibold normal-case rounded-full text-base-100 shadow-sm"
        >
          {backLabel}
        </button>
      </header>

      <p className="text-neutral/80">{product.description}</p>

      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="relative overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-xl">
          <img
            src={heroImageByGender[product.gender]}
            alt={`${genderLabel[product.gender]} inspiration`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          <div className="absolute left-4 bottom-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-base-100">
            <button
              type="button"
              className="badge badge-primary badge-sm"
              onClick={() => onSelectTag(genderLabel[product.gender])}
            >
              {genderLabel[product.gender]}
            </button>
            <button
              type="button"
              className="badge badge-outline badge-sm border-base-100/70 text-base-100/90"
              onClick={() => onSelectTag(product.category)}
            >
              {product.category}
            </button>
          </div>
        </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {galleryImagesByGender[product.gender].map((image) => (
              <div
                key={image.alt}
                className="overflow-hidden rounded-xl border border-base-300 bg-base-100"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-base-300 bg-base-100 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
            Details
          </p>
          <ul className="mt-2 space-y-2 text-sm text-neutral/90">
            <li className="flex items-center justify-between">
              <span>Price</span>
              <span className="font-semibold text-primary">
                ${product.price.toFixed(2)}
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Material</span>
              <span>{product.material}</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Sizes</span>
              <span>{product.sizes.join(", ")}</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Colors</span>
              <span className="flex gap-2">
                {product.color.map((color) => (
                  <button
                    key={`${product.id}-${color.name}`}
                    type="button"
                    className="flex items-center gap-1 text-xs rounded-full border border-base-300 px-2 py-1"
                    onClick={() => onSelectTag(color.name)}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-base-300"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-base-300 bg-base-100 p-4 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
            Purchase
          </p>
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text text-xs uppercase tracking-[0.2em] text-neutral/60">
                Size
              </span>
            </label>
            <select
              className="select select-bordered select-sm"
              value={selectedSize}
              onChange={(event) => setSelectedSize(event.target.value)}
            >
              {product.sizes.map((size) => (
                <option key={`${product.id}-${size}`} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text text-xs uppercase tracking-[0.2em] text-neutral/60">
                Color
              </span>
            </label>
            <div className="flex flex-wrap gap-2">
              {product.color.map((color) => {
                const isSelected = selectedColor?.name === color.name;
                return (
                  <button
                    key={`${product.id}-${color.name}`}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition ${
                      isSelected
                        ? "border-primary/70 bg-primary/10 text-primary"
                        : "border-base-300 bg-base-100 text-neutral"
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-base-300"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text text-xs uppercase tracking-[0.2em] text-neutral/60">
                Quantity
              </span>
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(event) =>
                setQuantity(Math.max(1, Number(event.target.value)))
              }
              className="input input-bordered input-sm"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral/80">Subtotal</p>
              <p className="text-xl font-semibold text-primary">
                ${(product.price * quantity).toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedColor}
              onClick={() =>
                selectedColor &&
                onAddToCart(product.id, selectedSize, selectedColor, quantity)
              }
            >
              Add to cart
            </button>
          </div>

          {!hasSingleColor && !selectedColor && (
            <p className="text-xs text-error/80">Please select a color first.</p>
          )}
        </div>
      </div>

      {isAdmin && (
        <div className="rounded-xl border border-primary/40 bg-primary/5 p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary">
                Admin product view
              </p>
              <p className="text-sm text-neutral/80">
                Review per-product sales, profitability, and channel
                performance.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-primary btn-sm"
              onClick={() => setShowSalesDrawer((prev) => !prev)}
            >
              {showSalesDrawer ? "Hide sales drawer" : "Show sales drawer"}
            </button>
          </div>

          {showSalesDrawer && (
              <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-4 rounded-lg border border-base-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
                      Admin info
                    </p>
                    <p className="text-sm text-neutral/80">
                      Sales, costs, and gross profit by channel.
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
                      Total gross
                    </p>
                    <p className="text-2xl font-semibold text-emerald-600">
                      {formatCurrency(grossProfit)}
                    </p>
                    <p className="text-xs text-neutral/60">
                      {product.sales.total} total sales
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {["Domestic sales", "International sales", "Total sales"].map(
                    (label, index) => {
                      const values = [
                        product.sales.domestic,
                        product.sales.international,
                        product.sales.total,
                      ];

                      return (
                        <div
                          key={label}
                          className="rounded-lg border border-base-200 bg-base-100 p-3"
                        >
                          <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
                            {label}
                          </p>
                          <p className="mt-1 text-xl font-semibold text-neutral">
                            {values[index]}
                          </p>
                        </div>
                      );
                    }
                  )}
                </div>

                <div className="overflow-hidden rounded-xl border border-base-200 bg-base-100">
                  <div className="grid grid-cols-4 bg-base-200/60 px-4 py-2 text-xs uppercase tracking-[0.15em] text-neutral/70">
                    <span className="font-semibold text-neutral/80">Metric</span>
                    <span className="text-right font-semibold text-neutral/80">
                      Domestic
                    </span>
                    <span className="text-right font-semibold text-neutral/80">
                      International
                    </span>
                    <span className="text-right font-semibold text-neutral/80">
                      Total
                    </span>
                  </div>

                  {[
                    {
                      label: "Sales × price",
                      values: [
                        domesticRevenue,
                        internationalRevenue,
                        revenue,
                      ],
                    },
                    {
                      label: "Sales × cost",
                      values: [domesticCost, internationalCost, totalCost],
                    },
                    {
                      label: "Gross profit",
                      values: [
                        domesticGrossProfit,
                        internationalGrossProfit,
                        grossProfit,
                      ],
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-4 border-t border-base-200 px-4 py-3 text-sm text-neutral/80"
                    >
                      <span className="font-semibold text-neutral">
                        {row.label}
                      </span>
                      {row.values.map((value, index) => (
                        <span
                          key={`${row.label}-${index}`}
                          className="text-right font-medium"
                        >
                          {formatCurrency(value)}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                </div>

                <div className="space-y-4 rounded-lg border border-primary/40 bg-primary/5 p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-primary">Charts</p>
                      <p className="text-sm text-neutral/70">
                        Visualize revenue, costs, profit, and order mix.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-lg border border-base-200 bg-base-100 p-3">
                    <p className="text-sm font-semibold text-neutral">Gross vs. cost</p>
                    <div className="h-72">
                      <Plot
                        data={profitBreakdown as Partial<PlotData>[]}
                        layout={{
                          ...adminChartLayout,
                          title: "Revenue, cost, and profit",
                          barmode: "group",
                          height: 280,
                        } as Partial<Layout>}
                        config={{ displayModeBar: false, responsive: true }}
                        style={{ width: "100%", height: "100%" }}
                        useResizeHandler
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-lg border border-base-200 bg-base-100 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-neutral">Sales mix</p>
                    </div>
                    <div className="h-64">
                      <Plot
                        data={[channelMix] as Partial<PlotData>[]}
                        layout={{
                          ...adminChartLayout,
                          title: "Domestic vs international orders",
                          height: 240,
                        } as Partial<Layout>}
                        config={{ displayModeBar: false, responsive: true }}
                        style={{ width: "100%", height: "100%" }}
                        useResizeHandler
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      <div className="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral/60">
              Related products
            </p>
            <p className="text-sm text-neutral/80">
              More {genderLabel[product.gender]} picks from {product.category}.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm text-xs normal-case text-primary"
            onClick={() => onSelectTag(product.category)}
          >
            Browse {product.category}
          </button>
        </div>

        {relatedProducts.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                product={relatedProduct}
                onSelect={onSelectProduct}
                onSelectTag={onSelectTag}
              />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-neutral/70">
            No related products available right now. Check back soon!
          </p>
        )}
      </div>
    </section>
  );
};

export default SingleProductView;
