import type { ReactElement } from "react";
import type {
  Account,
  DetailedCartItem,
  ViewConfig,
  ViewKey,
} from "../types";

interface HeaderProps {
  brandName: string;
  brandInitials: string;
  activeView: ViewKey;
  navigationLinks: ViewConfig[];
  cartQuantity: number;
  cartSubtotal: number;
  detailedCartItems: DetailedCartItem[];
  cartIcon: ReactElement;
  isLoggedIn: boolean;
  currentUser: Account | null;
  onNavigate: (view: ViewKey) => void;
  onLogout: () => void;
  onShowCredits: () => void;
}

const Header = ({
  brandName,
  brandInitials,
  activeView,
  navigationLinks,
  cartQuantity,
  cartSubtotal,
  detailedCartItems,
  cartIcon,
  isLoggedIn,
  currentUser,
  onNavigate,
  onLogout,
  onShowCredits,
}: HeaderProps) => {
  const handleCheckoutClick = () => {
    onNavigate("cart");

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto max-w-6xl px-6">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content z-[1] mt-3 w-52 rounded-box border border-base-300 bg-base-100 p-2 shadow"
          >
            {navigationLinks.map((view) => {
              const isActive = activeView === view.key;

              return (
                <li key={view.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate(view.key)}
                    className={
                      isActive ? "bg-base-200 font-semibold text-primary" : ""
                    }
                  >
                    {view.icon}
                    <span>{view.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <button
          type="button"
          className="btn btn-ghost px-1 text-xl font-semibold"
          onClick={() => onNavigate("home")}
        >
          <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">
            {brandInitials}
          </span>

        </button>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 px-1">
          {navigationLinks.map((view) => {
            const isActive = activeView === view.key;

            return (
              <li key={view.key}>
                <button
                  type="button"
                  className={`btn btn-ghost font-semibold ${
                    isActive ? "text-primary" : "text-base-content"
                  }`}
                  onClick={() => onNavigate(view.key)}
                >
                  {view.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              {cartIcon}
              <span className="badge badge-sm indicator-item">{cartQuantity}</span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="card card-compact dropdown-content z-50 mt-3 w-80 border border-base-300 bg-base-100 shadow"
          >
            <div className="card-body space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Your cart</span>
                <span className="badge badge-outline">{cartQuantity} items</span>
              </div>

              {detailedCartItems.length === 0 ? (
                <p className="text-sm text-base-content/70">
                  It looks a little empty right now.
                </p>
              ) : (
                <ul className="space-y-3">
                  {detailedCartItems.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}-${item.color.name}`}
                      className="flex items-start justify-between gap-3 rounded-lg bg-base-200/80 p-3"
                    >
                      <div>
                        <p className="text-sm font-semibold leading-tight">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-base-content/60">Size {item.size}</p>
                        <p className="text-xs text-base-content/60">
                          Color {item.color.name}
                        </p>
                        <p className="text-xs text-base-content/60">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-xs text-base-content/60">
                          ${item.product.price.toFixed(2)} each
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="card-actions">
                <div className="flex w-full items-center justify-between text-sm font-semibold">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <button
                  className="btn btn-primary btn-block"
                  onClick={handleCheckoutClick}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>

        {isLoggedIn && (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="Profile avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content z-[1] mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow"
            >
              <li className="menu-title">
                <span className="text-xs uppercase text-base-content/60">
                  Signed in as {currentUser?.username}
                </span>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate("login")}>
                  Profile
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate("about")}>
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={onShowCredits}>
                  Credits
                </button>
              </li>
              <li>
                <button type="button" onClick={onLogout}>
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  </header>
  );
};

export default Header;
