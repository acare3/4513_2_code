import type {
  Destination,
  Product,
  ProductColor,
  ShippingOption,
} from "../types";

type CartDisplayItem = {
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
};

type ShoppingCartViewProps = {
  items: CartDisplayItem[];
  subtotal: number;
  shippingOption: ShippingOption;
  destination: Destination;
  shippingCost: number;
  taxAmount: number;
  orderTotal: number;
  onUpdateQuantity: (
    productId: string,
    size: string,
    color: ProductColor,
    quantity: number
  ) => void;
  onRemoveItem: (productId: string, size: string, color: ProductColor) => void;
  onSelectProduct: (productId: string) => void;
  onContinueShopping?: () => void;
  onCheckout?: () => void;
  onSelectShippingOption: (option: ShippingOption) => void;
  onSelectDestination: (destination: Destination) => void;
};

const ShoppingCartView = ({
  items,
  subtotal,
  shippingOption,
  destination,
  shippingCost,
  taxAmount,
  orderTotal,
  onUpdateQuantity,
  onRemoveItem,
  onSelectProduct,
  onContinueShopping,
  onCheckout,
  onSelectShippingOption,
  onSelectDestination,
}: ShoppingCartViewProps) => {
  return (
    <section className="space-y-4 rounded-xl border border-base-300 bg-base-100 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-primary">
            Shopping Cart
          </p>
          <h2 className="text-2xl font-semibold text-base-content">
            Review your picks
          </h2>
          <p className="text-base-content/70">
            Save your cart locally so it&apos;s ready when you return.
          </p>
        </div>
        <div className="badge badge-primary badge-outline">
          {items.length} item{items.length === 1 ? "" : "s"}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-base-300 bg-base-200/80 p-4 text-base-content/70">
          <p>
            Your cart is empty. Browse items and tap &ldquo;Add to cart&rdquo;
            to save them here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.size}-${item.color.name}`}
              className="grid gap-3 rounded-lg border border-base-300 bg-base-200/60 p-4 md:grid-cols-[1.5fr_1fr_1fr]"
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold text-base-content">
                  {item.product.name}
                </p>
                <p className="text-xs text-base-content/70">
                  {item.product.category}
                </p>
                <p className="text-xs text-base-content/70">
                  Size: {item.size}
                </p>
                <p className="text-xs text-base-content/70">
                  Color: {item.color.name}
                </p>
                <button
                  type="button"
                  className="btn btn-link btn-xs px-0"
                  onClick={() => onSelectProduct(item.product.id)}
                >
                  View details
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-base-content/70">
                  Qty
                </label>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    onUpdateQuantity(
                      item.product.id,
                      item.size,
                      item.color,
                      Math.max(1, Number(event.target.value))
                    )
                  }
                  className="input input-bordered input-sm w-20"
                />
                <button
                  type="button"
                  className="btn btn-ghost btn-sm text-error"
                  onClick={() => onRemoveItem(item.product.id, item.size, item.color)}
                >
                  Remove
                </button>
              </div>

              <div className="text-right">
                <p className="text-sm text-base-content/70">
                  ${item.product.price.toFixed(2)} each
                </p>
                <p className="text-lg font-semibold text-base-content">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-4 rounded-lg border border-base-300 bg-base-200/80 p-4 md:grid-cols-2">
        <div className="space-y-3">
          <div>
            <p className="text-sm font-semibold text-base-content">Destination</p>
            <p className="text-xs text-base-content/70">
              Taxes apply only to Canadian orders. Shipping adjusts per region.
            </p>
            <select
              className="select select-bordered mt-2 w-full"
              value={destination}
              onChange={(event) =>
                onSelectDestination(event.target.value as Destination)
              }
            >
              <option value="Canada">Canada</option>
              <option value="United States">United States</option>
              <option value="International">International</option>
            </select>
          </div>

          <div>
            <p className="text-sm font-semibold text-base-content">Shipping</p>
            <p className="text-xs text-base-content/70">
              Pick the speed that works best for you.
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {["Standard", "Express", "Priority"].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`btn btn-sm ${
                    shippingOption === option
                      ? "btn-primary"
                      : "btn-outline"
                  }`}
                  onClick={() =>
                    onSelectShippingOption(option as ShippingOption)
                  }
                >
                  {option}
                </button>
              ))}
            </div>
            {subtotal > 500 && (
              <p className="mt-2 text-xs text-success">
                Merchandise over $500 qualifies for free shipping.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-base-content/70">Subtotal</span>
            <span className="font-semibold text-base-content">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-base-content/70">Shipping</span>
            <span className="font-semibold text-base-content">
              {shippingCost === 0 && subtotal > 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-base-content/70">Tax</span>
            <span className="font-semibold text-base-content">
              ${taxAmount.toFixed(2)}
            </span>
          </div>
          <div className="divider my-2"></div>
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onContinueShopping}
            >
              Continue shopping
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onCheckout}
              disabled={items.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoppingCartView;
