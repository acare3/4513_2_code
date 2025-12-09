import type { Dispatch, SetStateAction } from "react";
import { useEffect, useMemo, useState } from "react";
import { Pagination, ProductCard } from "../components";
import type { Product } from "../types";

const ITEMS_PER_PAGE = 12;

type BrowseViewProps = {
  products: Product[];
  loading: boolean;
  error: string | null;
  onSelectProduct: (productId: string) => void;
  preselectedTag: string | null;
  onClearPreselectedTag: () => void;
  onSelectTag: (tag: string) => void;
};

type FilterGroupProps = {
  title: string;
  options: string[];
  selected: Set<string>;
  onToggle: (value: string) => void;
  collapsed: boolean;
  onToggleCollapse: (title: string) => void;
};

const FilterGroup = ({
  title,
  options,
  selected,
  onToggle,
  collapsed,
  onToggleCollapse,
}: FilterGroupProps) => (
  <div className="space-y-2 rounded-lg border border-base-100/10 bg-neutral/40 p-3">
    <div className="flex items-center justify-between gap-2">
      <p className="text-sm font-semibold text-base-100">{title}</p>
      <button
        type="button"
        onClick={() => onToggleCollapse(title)}
        className="btn-ghost btn-xs text-base-200/90 hover:text-primary"
      >
        {collapsed ? "Show options" : "Hide options"}
      </button>
    </div>
    {!collapsed && (
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = selected.has(option);

          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={`btn btn-sm font-semibold normal-case rounded-full px-4 transition-all ${
                isActive
                  ? "btn-primary shadow-md shadow-primary/30"
                    : "btn-ghost border border-base-100/20 bg-neutral/60 text-base-100 hover:border-primary/60 hover:bg-neutral/80 hover:text-primary"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    )}
  </div>
);

const BrowseView = ({
  products,
  loading,
  error,
  onSelectProduct,
  preselectedTag,
  onClearPreselectedTag,
  onSelectTag,
}: BrowseViewProps) => {
  const [selectedGenders, setSelectedGenders] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedSizes, setSelectedSizes] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedColors, setSelectedColors] = useState<Set<string>>(
    () => new Set()
  );
  const [sortBy, setSortBy] = useState<"name" | "price" | "category">(
    "name"
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [collapsedFilters, setCollapsedFilters] = useState<
    Record<string, boolean>
  >({
    Gender: true,
    Category: true,
    Size: true,
    Colors: true,
  });

  const genderOptions = useMemo(
    () =>
      Array.from(new Set(products.map((product) => product.gender))).map(
        (gender) =>
          gender === "mens" ? "Men" : gender === "womens" ? "Women" : "Unisex"
      ),
    [products]
  );

  const categoryOptions = useMemo(
    () =>
      Array.from(new Set(products.map((product) => product.category))).sort(),
    [products]
  );

  const sizeOptions = useMemo(
    () =>
      Array.from(new Set(products.flatMap((product) => product.sizes))).sort(),
    [products]
  );

  const colorOptions = useMemo(
    () =>
      Array.from(
        new Set(
          products.flatMap((product) =>
            product.color.map((color) => color.name)
          )
        )
      ).sort(),
    [products]
  );

  const toggleSelection = (
    value: string,
    setter: Dispatch<SetStateAction<Set<string>>>
  ) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  };

  const handleClearFilters = () => {
    setSelectedGenders(new Set());
    setSelectedCategories(new Set());
    setSelectedSizes(new Set());
    setSelectedColors(new Set());
  };

  const toggleFilterVisibility = (title: string) => {
    setCollapsedFilters((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  useEffect(() => {
    if (!preselectedTag) {
      return;
    }

    const hasOptions =
      genderOptions.length > 0 ||
      categoryOptions.length > 0 ||
      sizeOptions.length > 0 ||
      colorOptions.length > 0;

    if (!hasOptions) {
      return;
    }

    const normalizedTag = preselectedTag.toLowerCase();

    const matchedGender = genderOptions.find(
      (option) => option.toLowerCase() === normalizedTag
    );
    const matchedCategory = categoryOptions.find(
      (option) => option.toLowerCase() === normalizedTag
    );
    const matchedSize = sizeOptions.find(
      (option) => option.toLowerCase() === normalizedTag
    );
    const matchedColor = colorOptions.find(
      (option) => option.toLowerCase() === normalizedTag
    );

    setSelectedGenders(matchedGender ? new Set([matchedGender]) : new Set());
    setSelectedCategories(
      matchedCategory ? new Set([matchedCategory]) : new Set()
    );
    setSelectedSizes(matchedSize ? new Set([matchedSize]) : new Set());
    setSelectedColors(matchedColor ? new Set([matchedColor]) : new Set());

    onClearPreselectedTag();
  }, [
    preselectedTag,
    genderOptions,
    categoryOptions,
    sizeOptions,
    colorOptions,
    onClearPreselectedTag,
  ]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const genderMatch =
        selectedGenders.size === 0 ||
        selectedGenders.has(
          product.gender === "mens"
            ? "Men"
            : product.gender === "womens"
            ? "Women"
            : "Unisex"
        );
      const categoryMatch =
        selectedCategories.size === 0 ||
        selectedCategories.has(product.category);
      const sizeMatch =
        selectedSizes.size === 0 ||
        product.sizes.some((size) => selectedSizes.has(size));
      const colorMatch =
        selectedColors.size === 0 ||
        product.color.some((color) => selectedColors.has(color.name));

      return genderMatch && categoryMatch && sizeMatch && colorMatch;
    });
  }, [
    products,
    selectedCategories,
    selectedColors,
    selectedGenders,
    selectedSizes,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, sortDirection]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );

  const sortedProducts = useMemo(() => {
    const sorters = {
      name: (a: Product, b: Product) => a.name.localeCompare(b.name),
      price: (a: Product, b: Product) => a.price - b.price,
      category: (a: Product, b: Product) =>
        a.category.localeCompare(b.category),
    } satisfies Record<string, (a: Product, b: Product) => number>;

    const direction = sortDirection === "asc" ? 1 : -1;

    return [...filteredProducts].sort(
      (a, b) => sorters[sortBy](a, b) * direction
    );
  }, [filteredProducts, sortBy, sortDirection]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, sortedProducts]);

  const activeFilters = useMemo(() => {
    const filters: { category: string; value: string }[] = [];

    selectedGenders.forEach((value) =>
      filters.push({ category: "Gender", value })
    );
    selectedCategories.forEach((value) =>
      filters.push({ category: "Category", value })
    );
    selectedSizes.forEach((value) => filters.push({ category: "Size", value }));
    selectedColors.forEach((value) =>
      filters.push({ category: "Color", value })
    );

    return filters;
  }, [selectedCategories, selectedColors, selectedGenders, selectedSizes]);

  return (
    <section className="space-y-4">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-primary">
          Browse
        </p>
        <h2 className="text-2xl font-semibold text-base-content">
          Product discovery
        </h2>

      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4 rounded-xl border border-base-100/10 bg-neutral/70 p-4 shadow-xl shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary">
                Filters
              </p>
            </div>
            <button
              type="button"
              onClick={handleClearFilters}
              className="btn btn-primary btn-xs font-semibold normal-case rounded-full text-base-100 shadow-sm"
              disabled={
                selectedGenders.size === 0 &&
                selectedCategories.size === 0 &&
                selectedSizes.size === 0 &&
                selectedColors.size === 0
              }
            >
              Clear
            </button>
          </div>

          <div className="space-y-4">
            <FilterGroup
              title="Gender"
              options={genderOptions}
              selected={selectedGenders}
              onToggle={(value) => toggleSelection(value, setSelectedGenders)}
              collapsed={collapsedFilters.Gender}
              onToggleCollapse={toggleFilterVisibility}
            />

            <FilterGroup
              title="Category"
              options={categoryOptions}
              selected={selectedCategories}
              onToggle={(value) =>
                toggleSelection(value, setSelectedCategories)
              }
              collapsed={collapsedFilters.Category}
              onToggleCollapse={toggleFilterVisibility}
            />

            <FilterGroup
              title="Size"
              options={sizeOptions}
              selected={selectedSizes}
              onToggle={(value) => toggleSelection(value, setSelectedSizes)}
              collapsed={collapsedFilters.Size}
              onToggleCollapse={toggleFilterVisibility}
            />

            <FilterGroup
              title="Colors"
              options={colorOptions}
              selected={selectedColors}
              onToggle={(value) => toggleSelection(value, setSelectedColors)}
              collapsed={collapsedFilters.Colors}
              onToggleCollapse={toggleFilterVisibility}
            />
          </div>
        </aside>

        <div className="space-y-4">
          {loading && (
            <p className="text-sm text-base-300">Loading catalog…</p>
          )}
          {error && <p className="text-sm text-red-300">{error}</p>}

          {!loading && !error && (
            <div className="space-y-3 rounded-lg border border-base-100/10 bg-neutral/70 px-4 py-3 text-sm text-base-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  Showing <strong>{filteredProducts.length}</strong> item
                  {filteredProducts.length === 1 ? "" : "s"}
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <label className="uppercase tracking-[0.2em] text-primary">
                    Sort by
                  </label>
                  <select
                    className="select select-bordered select-xs rounded-full bg-neutral/90 text-base-100"
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value as typeof sortBy)
                    }
                  >
                    <option value="name">Product name</option>
                    <option value="price">Price</option>
                    <option value="category">Category</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setSortDirection((prev) =>
                        prev === "asc" ? "desc" : "asc"
                      )
                    }
                    className="btn btn-ghost btn-xs rounded-full border border-base-100/20 bg-neutral/60 px-3 text-xs font-semibold text-base-100 hover:border-primary/60 hover:bg-neutral/80 hover:text-primary"
                  >
                    {sortDirection === "asc" ? "Asc" : "Desc"}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {activeFilters.length > 0 ? (
                  activeFilters.map((filter) => (
                    <span
                      key={`${filter.category}-${filter.value}`}
                      className="flex items-center gap-1 rounded-full border border-base-100/70 bg-white px-3 py-1 text-neutral shadow-sm"
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral/70">
                        {filter.category}
                      </span>
                      <span className="font-medium text-neutral">{filter.value}</span>
                    </span>
                  ))
                ) : (
                  <span className="text-base-300/80">No active filters</span>
                )}
              </div>
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="text-sm text-base-200/90">
              No products match the selected filters.
            </p>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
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
                  onPageChange={setCurrentPage}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrowseView;
