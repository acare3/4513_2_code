import type { ReactElement } from "react";
import { useEffect, useMemo, useState } from "react";
import accountData from "../accounts.json";
import { Footer, Header } from "./components";
import {
  AboutView,
  BrowseView,
  HomeView,
  LoginView,
  MenView,
  SalesDashboardView,
  ShoppingCartView,
  SingleProductView,
  WomenView,
} from "./views";
import type {
  Account,
  CartItem,
  DetailedCartItem,
  Product,
  ProductColor,
  Destination,
  ShippingOption,
  ViewConfig,
  ViewKey,
} from "./types";

const DATA_URL =
  "https://gist.githubusercontent.com/rconnolly/d37a491b50203d66d043c26f33dbd798/raw/37b5b68c527ddbe824eaed12073d266d5455432a/clothing-compact.json";

type ProductListViewKey = Extract<ViewKey, "women" | "men" | "browse">;

const viewIcons: Record<ViewKey, ReactElement> = {
  home: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
      />
    </svg>
  ),
  women: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.75a4.5 4.5 0 00-1.125 8.874V14.25H8.25a.75.75 0 000 1.5h2.625v2.25H8.25a.75.75 0 000 1.5h2.625v.75a.75.75 0 001.5 0v-.75H15.75a.75.75 0 000-1.5h-3.375v-2.25H15.75a.75.75 0 000-1.5h-3.375v-1.626A4.5 4.5 0 0012 3.75z"
      />
    </svg>
  ),
  men: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.25 6.087A4.501 4.501 0 0012 3.75c-2.347 0-4.25 1.903-4.25 4.25a4.251 4.251 0 002.337 3.8l.163.083a1.875 1.875 0 011.037 1.677v.107a2.25 2.25 0 01-2.25 2.25H7.5"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75v6" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.75 19.5h2.798a2.452 2.452 0 002.452-2.452v-.458c0-.684-.272-1.341-.757-1.826l-1.524-1.524a4.464 4.464 0 01-1.309-3.17V6.75"
      />
    </svg>
  ),
  browse: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 6.75H7.5A2.25 2.25 0 005.25 9v10.5m0 0A2.25 2.25 0 007.5 21.75H9m-3.75-2.25v-9M15 6.75h1.5A2.25 2.25 0 0118.75 9v10.5m0 0a2.25 2.25 0 01-2.25 2.25H15m3.75-2.25v-9"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2.25v13.5m0 0l-3-3m3 3l3-3"
      />
    </svg>
  ),
  cart: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437m0 0l1.2 4.5M7.106 5.272h11.638c1.026 0 1.773.987 1.496 1.973l-1.234 4.43a1.125 1.125 0 01-1.085.825H8.707a1.125 1.125 0 01-1.093-.883L6.12 6.555m0 0L5.106 2.728M9 21a.75.75 0 100-1.5A.75.75 0 009 21zm8.25 0a.75.75 0 100-1.5.75.75 0 000 1.5z"
      />
    </svg>
  ),
  login: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
      />
    </svg>
  ),
  about: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.25 11.25l-.041-.02a.75.75 0 10-.627 1.355l.03.015M11.25 11.25l.041-.02M11.25 11.25l.041.02M12 6h.008v.008H12V6zm0 12h.008v.008H12V18z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9zm-9 3.75v-4.5"
      />
    </svg>
  ),
  dashboard: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 13.5l5-5L13.5 11l7.5-6-7.5 13.5L8 14l-5 4.5"
      />
    </svg>
  ),
  single: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 8.25H9m12-3h-4.25c-.966 0-1.75.784-1.75 1.75v10.5c0 .966.784 1.75 1.75 1.75H21m0-14h-.25C19.784 5.5 19 6.284 19 7.25v9.5c0 .966.784 1.75 1.75 1.75H21m0-14v14"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5.25h11.25M3 9h11.25M3 12.75h11.25M3 16.5h6.75"
      />
    </svg>
  ),
};

const BRAND_NAME = "Fancy Pants Outfitters";
const BRAND_INITIALS = "FP";
const PRODUCT_STORAGE_KEY = "fancypants-products";
const SHIPPING_RATES: Record<ShippingOption, Record<Destination, number>> = {
  Standard: {
    Canada: 10,
    "United States": 15,
    International: 20,
  },
  Express: {
    Canada: 25,
    "United States": 25,
    International: 30,
  },
  Priority: {
    Canada: 35,
    "United States": 50,
    International: 50,
  },
};

const accounts: Account[] = accountData;

const views: ViewConfig[] = [
  { key: "home", label: "Home", icon: viewIcons.home },
  { key: "women", label: "Women", icon: viewIcons.women },
  { key: "men", label: "Men", icon: viewIcons.men },
  { key: "browse", label: "Browse", icon: viewIcons.browse },
  { key: "about", label: "About", icon: viewIcons.about },
  {
    key: "dashboard",
    label: "Sales Dashboard",
    icon: viewIcons.dashboard,
    requiresAuth: true,
    requiresAdmin: true,
  },
  { key: "login", label: "Login", icon: viewIcons.login },
  { key: "cart", label: "Cart", icon: viewIcons.cart },
];

function App() {
  const [activeView, setActiveView] = useState<ViewKey>(() => {
    if (typeof window === "undefined") return "home";
    const stored = localStorage.getItem("fancypants-active-view");
    return stored &&
      [
        "home",
        "women",
        "men",
        "browse",
        "cart",
        "login",
        "about",
        "dashboard",
        "single",
      ].includes(stored)
      ? (stored as ViewKey)
      : "home";
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [productReturnView, setProductReturnView] =
    useState<ProductListViewKey>("browse");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showCredits, setShowCredits] = useState<boolean>(false);
  const [pendingBrowseTag, setPendingBrowseTag] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<Account | null>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("fancypants-current-user");
    if (!stored) return null;

    try {
      return JSON.parse(stored) as Account;
    } catch (parseError) {
      console.error("Error parsing saved user", parseError);
      return null;
    }
  });
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem("fancypants-cart");
    if (!stored) return [];

    try {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];

      return parsed.map((item) => ({
        productId: item.productId,
        size: item.size,
        quantity: item.quantity ?? 1,
        color:
          item.color ?? ({ name: "Unspecified", hex: "#000000" } satisfies ProductColor),
      }));
    } catch (parseError) {
      console.error("Error parsing saved cart", parseError);
      return [];
    }
  });
  const [shippingOption, setShippingOption] = useState<ShippingOption>(
    "Standard"
  );
  const [destination, setDestination] = useState<Destination>("Canada");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isLoggedIn = currentUser !== null;

  const detailedCartItems = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = products.find(
            (productItem) => productItem.id === item.productId
          );
          if (!product) return null;
          return {
            product,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
          };
        })
        .filter(
          (item): item is DetailedCartItem => item !== null
        ),
    [cartItems, products]
  );

  const cartQuantity = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      detailedCartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [detailedCartItems]
  );

  const shippingCost = useMemo(() => {
    if (cartSubtotal === 0 || cartSubtotal > 500) {
      return 0;
    }

    const destinationRates = SHIPPING_RATES[shippingOption];
    return destinationRates[destination] ?? 0;
  }, [cartSubtotal, destination, shippingOption]);

  const taxAmount = useMemo(
    () => (destination === "Canada" ? cartSubtotal * 0.05 : 0),
    [cartSubtotal, destination]
  );

  const orderTotal = useMemo(
    () => cartSubtotal + shippingCost + taxAmount,
    [cartSubtotal, shippingCost, taxAmount]
  );

  const authenticateUser = (
    username: string,
    password: string
  ): { success: true; user: Account } | { success: false; message: string } => {
    const normalizedUsername = username.trim().toLowerCase();
    const sanitizedPassword = password.trim();

    if (!normalizedUsername || !sanitizedPassword) {
      return {
        success: false,
        message: "Please provide both a username and password.",
      } as const;
    }

    const matchedAccount =
      accounts.find(
        (account) =>
          account.username.toLowerCase() === normalizedUsername &&
          account.password === sanitizedPassword
      ) ?? null;

    if (!matchedAccount) {
      const existingUser = accounts.find(
        (account) => account.username.toLowerCase() === normalizedUsername
      );

      return {
        success: false,
        message: existingUser
          ? "That password is incorrect for this account."
          : "No account matches that username.",
      } as const;
    }

    return { success: true, user: matchedAccount } as const;
  };

  const navigationLinks: ViewConfig[] = useMemo(() => {
    const baseLinks: ViewKey[] = ["home", "women", "men", "browse", "about"];
    const result: ViewConfig[] = baseLinks
      .map((key) => views.find((view) => view.key === key)!)
      .filter(Boolean);

    if (currentUser?.isAdmin) {
      result.push(views.find((view) => view.key === "dashboard")!);
    }

    result.push({
      ...views.find((view) => view.key === "login")!,
      label: isLoggedIn ? "Profile" : "Login",
    });

    return result;
  }, [isLoggedIn, currentUser]);

  const footerLinks: ViewKey[] = ["home", "women", "men", "browse", "about"];

  useEffect(() => {
    const view = views.find((item) => item.key === activeView);

    if (view?.requiresAdmin && !currentUser?.isAdmin) {
      setActiveView(isLoggedIn ? "home" : "login");
      return;
    }

    if (view?.requiresAuth && !isLoggedIn) {
      setActiveView("login");
    }
  }, [activeView, isLoggedIn, currentUser]);

  useEffect(() => {
    const fetchProducts = async () => {
      if (typeof window !== "undefined") {
        const cachedProducts = localStorage.getItem(PRODUCT_STORAGE_KEY);
        if (cachedProducts) {
          try {
            const parsed = JSON.parse(cachedProducts);
            if (Array.isArray(parsed)) {
              setProducts(parsed as Product[]);
              setError(null);
              setLoading(false);
              return;
            }
          } catch (parseError) {
            console.error("Error parsing cached products", parseError);
          }
        }
      }

      try {
        setLoading(true);
        setError(null);
        const response = await fetch(DATA_URL);
        if (!response.ok) {
          throw new Error("Unable to load product data");
        }
        const data = (await response.json()) as Product[];
        setProducts(data);
        if (typeof window !== "undefined") {
          localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(data));
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("fancypants-active-view", activeView);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("fancypants-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentUser) {
      localStorage.setItem(
        "fancypants-current-user",
        JSON.stringify(currentUser)
      );
    } else {
      localStorage.removeItem("fancypants-current-user");
    }
  }, [currentUser]);

  useEffect(() => {
    if (!toastMessage) return undefined;

    const timeout = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  const currentView = views.find((v) => v.key === activeView);
  const currentViewLabel =
    activeView === "login" && isLoggedIn ? "Profile" : currentView?.label;

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const handleNavigate = (view: ViewKey) => {
    const targetView = views.find((item) => item.key === view);

    if (targetView?.requiresAdmin && !currentUser?.isAdmin) {
      setActiveView(isLoggedIn ? "home" : "login");
      return;
    }

    if (targetView?.requiresAuth && !isLoggedIn) {
      setActiveView("login");
      return;
    }

    setActiveView(view);
  };

  const handleNavigateFromBreadcrumbs = (
    view: "home" | "women" | "men" | "browse",
    tag?: string
  ) => {
    if (tag) {
      setPendingBrowseTag(tag);
      setProductReturnView("browse");
      setActiveView("browse");
      return;
    }

    if (["women", "men", "browse"].includes(view)) {
      setProductReturnView(view as ProductListViewKey);
    }
    setActiveView(view);
  };

  const handleSelectProduct = (productId: string) => {
    if (["women", "men", "browse"].includes(activeView)) {
      setProductReturnView(activeView as ProductListViewKey);
    } else {
      setProductReturnView("browse");
    }

    setSelectedProductId(productId);
    setActiveView("single");
  };

  const handleSelectTag = (tag: string) => {
    setPendingBrowseTag(tag);
    setActiveView("browse");
  };

  const handleAddToCart = (
    productId: string,
    size?: string,
    color?: ProductColor,
    quantity = 1
  ) => {
    const product = products.find((item) => item.id === productId);
    if (!product || !color) return;

    const selectedSize = size ?? product.sizes[0] ?? "One Size";

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === productId &&
          item.size === selectedSize &&
          item.color.name === color.name
      );

      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { productId, size: selectedSize, color, quantity }];
    });
  };

  const handleUpdateCartQuantity = (
    productId: string,
    size: string,
    color: ProductColor,
    quantity: number
  ) => {
    setCartItems((prev) => {
      if (quantity <= 0) {
        return prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.size === size &&
              item.color.name === color.name
            )
        );
      }

      return prev.map((item) =>
        item.productId === productId &&
        item.size === size &&
        item.color.name === color.name
          ? { ...item, quantity }
          : item
      );
    });
  };

  const handleRemoveCartItem = (
    productId: string,
    size: string,
    color: ProductColor
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.color.name === color.name
          )
      )
    );
  };

  const handleCheckout = () => {
    setCartItems([]);
    setToastMessage("Order placed! Thanks for shopping with us.");
    setActiveView("home");
  };

  const handleLogin = (username: string, password: string) => {
    const result = authenticateUser(username, password);

    if (result.success) {
      setCurrentUser(result.user);
      setToastMessage(`Signed in as ${result.user.username}`);
      setActiveView("home");
      return result;
    }

    return result;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToastMessage("Signed out successfully.");
    setActiveView("home");
  };

  const renderView = () => {
    switch (activeView) {
      case "home":
        return (
          <HomeView
            products={products}
            loading={loading}
            error={error}
            onSelectProduct={handleSelectProduct}
            onSelectTag={handleSelectTag}
            onNavigateToView={handleNavigate}
            isAdmin={currentUser?.isAdmin ?? false}
          />
        );
      case "women":
        return (
          <WomenView
            products={products}
            loading={loading}
            error={error}
            onSelectProduct={handleSelectProduct}
            onSelectTag={handleSelectTag}
          />
        );
      case "men":
        return (
          <MenView
            products={products}
            loading={loading}
            error={error}
            onSelectProduct={handleSelectProduct}
            onSelectTag={handleSelectTag}
          />
        );
      case "browse":
        return (
          <BrowseView
            products={products}
            loading={loading}
            error={error}
            onSelectProduct={handleSelectProduct}
            preselectedTag={pendingBrowseTag}
            onClearPreselectedTag={() => setPendingBrowseTag(null)}
            onSelectTag={handleSelectTag}
          />
        );
      case "about":
        return <AboutView />;
      case "cart":
        return (
          <ShoppingCartView
            items={detailedCartItems}
            subtotal={cartSubtotal}
            shippingOption={shippingOption}
            destination={destination}
            shippingCost={shippingCost}
            taxAmount={taxAmount}
            orderTotal={orderTotal}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onSelectProduct={handleSelectProduct}
            onContinueShopping={() => setActiveView("browse")}
            onCheckout={handleCheckout}
            onSelectShippingOption={setShippingOption}
            onSelectDestination={setDestination}
          />
        );
      case "login":
        return (
          <LoginView
            onLogin={handleLogin}
            onLogout={handleLogout}
            currentUser={currentUser}
            availableAccounts={accounts}
          />
        );
      case "dashboard":
        return currentUser?.isAdmin ? (
          <SalesDashboardView
            products={products}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          <LoginView
            onLogin={handleLogin}
            onLogout={handleLogout}
            currentUser={currentUser}
            availableAccounts={accounts}
          />
        );
      case "single":
        return (
          <SingleProductView
            product={selectedProduct}
            loading={loading}
            error={error}
            onBack={() => setActiveView(productReturnView)}
            backLabel={
              productReturnView === "men"
                ? "Back to men"
                : productReturnView === "women"
                ? "Back to women"
                : "Back to browse"
            }
            onNavigateToView={handleNavigateFromBreadcrumbs}
            onSelectTag={handleSelectTag}
            onSelectProduct={handleSelectProduct}
            products={products}
            onAddToCart={handleAddToCart}
            isAdmin={currentUser?.isAdmin ?? false}
          />
        );
      default:
        return (
          <HomeView
            products={products}
            loading={loading}
            error={error}
            onSelectProduct={handleSelectProduct}
            onSelectTag={handleSelectTag}
            onNavigateToView={handleNavigate}
            isAdmin={currentUser?.isAdmin ?? false}
          />
        );
    }
  };

  return (
    <div
      data-theme="fancypants"
      className="flex min-h-screen flex-col bg-base-200 text-base-content"
    >
      <Header
        brandName={BRAND_NAME}
        brandInitials={BRAND_INITIALS}
        activeView={activeView}
        navigationLinks={navigationLinks}
        cartQuantity={cartQuantity}
        cartSubtotal={cartSubtotal}
        detailedCartItems={detailedCartItems}
        cartIcon={viewIcons.cart}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        onShowCredits={() => setShowCredits(true)}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-8">

          <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-xl">
            {renderView()}
          </div>

      </main>

      <Footer
        brandName={BRAND_NAME}
        brandInitials={BRAND_INITIALS}
        footerLinks={footerLinks}
        views={views}
        onNavigate={handleNavigate}
        onShowCredits={() => setShowCredits(true)}
      />

      {showCredits && (
        <div className="modal modal-open">
            <div className="modal-box max-w-lg bg-base-100 shadow-2xl">
            <h3 className="text-xl font-semibold">Credits</h3>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-base-content/80">
              <p>
                This experience is styled with{" "}
                <a
                  href="https://tailwindcss.com/"
                  className="link link-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>Tailwind CSS</strong>
                </a>{" "}
                utilities and polished with{" "}
                <a
                  href="https://daisyui.com/"
                  className="link link-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>DaisyUI</strong>
                </a>{" "}
                components to deliver consistent, accessible UI patterns.
              </p>
              <p>
                Interactive charts and analytics are powered by{" "}
                <a
                  href="https://plotly.com/javascript/"
                  className="link link-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>Plotly.js</strong>
                </a>{" "}
                and the{" "}
                <a
                  href="https://github.com/plotly/react-plotly.js"
                  className="link link-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>react-plotly.js</strong>
                </a>{" "}
                bindings.
              </p>
              <p>
                All product photography is sourced from Pixabay courtesy of user{" "}
                <a
                  href="https://pixabay.com/users/pexels-2286921/"
                  className="link link-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pexels
                </a>
                .
              </p>
            </div>
            <div className="modal-action">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowCredits(false)}
              >
                Close
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setShowCredits(false)}>
            <button type="button">close</button>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-success shadow-lg">
            <span>{toastMessage}</span>
            <button
              type="button"
              className="btn btn-ghost btn-xs"
              onClick={() => setToastMessage(null)}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
