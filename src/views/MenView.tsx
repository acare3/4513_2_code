import { useEffect, useMemo, useState } from "react";
import { Pagination } from "../components";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types";
import menFeatureImg from "../../img/man_closeup.jpg";
import menLayeringImg from "../../img/blue_sweater.jpg";
import menShoesImg from "../../img/shoes.jpg";

const ITEMS_PER_PAGE = 12;

type MenViewProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
  onSelectProduct: (productId: string) => void;
  onSelectTag: (tag: string) => void;
};

const MenView = ({
  products,
  loading,
  error,
  onSelectProduct,
  onSelectTag,
}: MenViewProps) => {
  const mensProducts = useMemo(
    () =>
      products
        .filter((product) => product.gender === "mens")
        .sort((a, b) => b.sales.total - a.sales.total),
    [products]
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [mensProducts]);

  const totalPages = Math.max(
    1,
    Math.ceil(mensProducts.length / ITEMS_PER_PAGE)
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return mensProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, mensProducts]);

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
      <div className="relative overflow-hidden rounded-2xl border border-base-300 bg-neutral shadow-xl shadow-black/10">
        <img
          src={menFeatureImg}
          alt="Menswear closeup"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />

        <div className="relative grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div className="space-y-3 text-base-100">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">
              Men
            </p>
            <h2 className="text-3xl font-semibold leading-tight">
              Men&apos;s collection
            </h2>
            <p className="text-base-200/90">
              Showcase wardrobe essentials, sport-inspired drops, and
              smart-casual picks layered with tactile textures and premium
              finishes.
            </p>
            <ul className="grid gap-2 text-sm text-base-200/90 md:grid-cols-2">
              <li className="flex items-center gap-2">
                {renderTag("New", "badge badge-sm badge-primary")}
                Performance knits for weekday commutes
              </li>
              <li className="flex items-center gap-2">
                {renderTag("Essential", "badge badge-sm badge-secondary")}
                Tailored layers for cool nights
              </li>
              <li className="flex items-center gap-2">
                {renderTag("Detail", "badge badge-sm badge-outline text-base-100")}
                Durable soles and breathable uppers
              </li>
              <li className="flex items-center gap-2">
                {renderTag("Fit", "badge badge-sm bg-white text-neutral")}
                Inclusive sizing across the full line
              </li>
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-base-100/10 bg-base-100/5 backdrop-blur">
              <img
                src={menLayeringImg}
                alt="Layered sweater"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-base-100/10 bg-base-100/5 backdrop-blur">
              <img
                src={menShoesImg}
                alt="Footwear closeup"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <p className="text-sm text-base-content/70">
          Loading men&apos;s items…
        </p>
      )}
      {error && <p className="text-sm text-error">{error}</p>}

      {!loading && !error && mensProducts.length === 0 && (
        <p className="text-sm text-base-content/80">
          No products available right now.
        </p>
      )}

      {!loading && !error && mensProducts.length > 0 && (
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

export default MenView;
