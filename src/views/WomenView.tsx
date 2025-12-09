import { useEffect, useMemo, useState } from "react";
import { Pagination } from "../components";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types";
import womenHeroImg from "../../img/women_closeup.jpg";
import womenYogaImg from "../../img/women_doing_yoga.jpg";
import womenDressImg from "../../img/dress_clothing.jpg";

const ITEMS_PER_PAGE = 12;

type WomenViewProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
  onSelectProduct: (productId: string) => void;
  onSelectTag: (tag: string) => void;
};

const WomenView = ({
  products,
  loading,
  error,
  onSelectProduct,
  onSelectTag,
}: WomenViewProps) => {
  const womensProducts = useMemo(
    () =>
      products
        .filter((product) => product.gender === "womens")
        .sort((a, b) => b.sales.total - a.sales.total),
    [products]
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [womensProducts]);

  const totalPages = Math.max(
    1,
    Math.ceil(womensProducts.length / ITEMS_PER_PAGE)
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return womensProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, womensProducts]);

  const renderTag = (label: string, className: string) => (
    <button
      type="button"
      className={className}
      onClick={() => onSelectTag(label)}
    >
      {label}
    </button>
  );

  return (
    <section className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-xl">
        <img
          src={womenHeroImg}
          alt="Woman posing in neutral outfit"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/60" />

        <div className="relative grid gap-6 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">
              Women
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-base-content">
              Women&apos;s collection
            </h2>
            <p className="text-base-content/80">
              Browse current arrivals, tailored fits, and standout looks curated
              for women with breathable fabrics and elevated details.
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-base-content/80">
              {renderTag("Versatile layers", "badge badge-primary badge-sm")}
              {renderTag("Studio ready", "badge badge-secondary badge-sm")}
              {renderTag(
                "Soft tailoring",
                "badge badge-ghost badge-sm border-primary/40 text-primary"
              )}
              {renderTag("Mindful materials", "badge badge-outline badge-sm")}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-primary/20 bg-base-100/80 shadow-lg shadow-primary/10">
              <img
                src={womenYogaImg}
                alt="Woman practicing yoga"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-primary/20 bg-base-100/80 shadow-lg shadow-primary/10">
              <img
                src={womenDressImg}
                alt="Draped dress"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <p className="text-sm text-base-content/70">
          Loading women&apos;s items…
        </p>
      )}
      {error && <p className="text-sm text-error">{error}</p>}

      {!loading && !error && womensProducts.length === 0 && (
        <p className="text-sm text-base-content/80">
          No products available right now.
        </p>
      )}

      {!loading && !error && womensProducts.length > 0 && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onSelectTag={onSelectTag}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </section>
  );
};

export default WomenView;
