import type { Product } from "../types";

import type React from "react";
import browseCollectionImg from "../../img/shoes.jpg";
import menCollectionImg from "../../img/blue_sweater.jpg";
import womenCollectionImg from "../../img/women_closeup.jpg";

type ProductCardProps = {
  product: Product;
  onSelect: (productId: string) => void;
  onSelectTag?: (tag: string) => void;
};

const ProductCard = ({ product, onSelect, onSelectTag }: ProductCardProps) => {
  const handleCardClick = () => onSelect(product.id);

  const handleKeyDown: React.KeyboardEventHandler<HTMLElement> = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(product.id);
    }
  };

  const handleTagClick = (value: string, event: React.MouseEvent) => {
    event.stopPropagation();
    onSelectTag?.(value);
  };

  const imageQuery = encodeURIComponent(`${product.category} ${product.name} clothing`);
  const imageUrl = `https://source.unsplash.com/600x400/?${imageQuery}`;
  const fallbackImage =
    product.gender === "womens"
      ? womenCollectionImg
      : product.gender === "mens"
      ? menCollectionImg
      : browseCollectionImg;
  const isBestSeller = product.sales.total >= 175;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      className="group flex flex-col overflow-hidden rounded-xl border border-base-100/10 bg-neutral/70 shadow transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={`${product.name} product photo`}
          onError={(event) => {
            const target = event.currentTarget;
            if (target.src !== fallbackImage) {
              target.src = fallbackImage;
            }
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {isBestSeller && (
            <span className="badge badge-secondary badge-sm shadow-md shadow-secondary/30">Best Seller</span>
          )}
          <button
            type="button"
            onClick={(event) =>
              handleTagClick(
                product.gender === "womens"
                  ? "Women"
                  : product.gender === "mens"
                  ? "Men"
                  : "Unisex",
                event
              )
            }
            className="btn btn-xs rounded-full bg-white/90 text-xs font-semibold text-primary shadow"
          >
            {product.gender === "womens"
              ? "Women"
              : product.gender === "mens"
              ? "Men"
              : "Unisex"}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.25em] text-base-300">{product.id}</p>
            <h3 className="text-lg font-semibold text-base-100">{product.name}</h3>
            <p className="text-sm text-base-200/80">{product.category}</p>
          </div>
          <p className="rounded-full bg-white px-3 py-1 text-lg font-semibold text-primary shadow-sm">
            ${product.price.toFixed(2)}
          </p>
        </div>

        <p className="line-clamp-2 text-sm text-base-200/90">{product.description}</p>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-neutral/60 px-3 py-1 text-base-100">
            {product.color.length} color{product.color.length === 1 ? "" : "s"}
          </span>
          {product.color.map((color) => (
            <button
              key={`${product.id}-${color.name}`}
              type="button"
              className="flex items-center gap-2 rounded-full bg-neutral/60 px-3 py-1 text-base-100 shadow-sm"
              onClick={(event) => handleTagClick(color.name, event)}
            >
              <span
                className="h-3 w-3 rounded-full border border-base-100/30"
                style={{ backgroundColor: color.hex }}
              />
              {color.name}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
