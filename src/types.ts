import type { ReactElement } from "react";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductSales = {
  domestic: number;
  international: number;
  total: number;
};

export type Product = {
  id: string;
  name: string;
  gender: "mens" | "womens" | "unisex";
  category: string;
  description: string;
  price: number;
  cost: number;
  color: ProductColor[];
  sizes: string[];
  material: string;
  sales: ProductSales;
};

export type CartItem = {
  productId: string;
  size: string;
  color: ProductColor;
  quantity: number;
};

export type ShippingOption = "Standard" | "Express" | "Priority";

export type Destination = "Canada" | "United States" | "International";

export type Account = {
  username: string;
  password: string;
  isAdmin: boolean;
};

export type ViewKey =
  | "home"
  | "women"
  | "men"
  | "browse"
  | "cart"
  | "login"
  | "about"
  | "dashboard"
  | "single";

export type ViewConfig = {
  key: ViewKey;
  label: string;
  requiresAuth?: boolean;
  requiresAdmin?: boolean;
  icon: ReactElement;
};

export type DetailedCartItem = {
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
};
