import type { Product } from "./product.types";

// Single item in cart
export interface CartItem {
  product: Product;
  quantity: number;
  price: number;
}

// Cart structure
export interface Cart {
  items: CartItem[];
  totalPrice: number;
}

// Checkout item
export interface CheckoutItem {
  productId: string;
  quantity: number;
}

// Checkout response
export interface CheckoutResponse {
  items: Array<{
    productId: string;
    name: string;
    quantity: number;
    price: number;
    newStock: number;
  }>;
  total: number;
}
