import { Product } from "./store";

export const GST_RATE = 0.18; // 18%

export interface CartItem {
  product: Product;
  qty: number;
}

export interface CartTotals {
  subtotal: number;      // sum of (price × qty) — price is GST-exclusive
  gst: number;           // 18% of subtotal
  delivery: number;      // always 0 (free)
  total: number;         // subtotal + gst + delivery
  itemCount: number;
}

const CART_KEY = "apd_cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(product: Product): CartItem[] {
  const cart = getCart();
  const existing = cart.find((i) => i.product.id === product.id);
  let updated: CartItem[];
  if (existing) {
    updated = cart.map((i) =>
      i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
    );
  } else {
    updated = [...cart, { product, qty: 1 }];
  }
  saveCart(updated);
  return updated;
}

export function removeFromCart(productId: string): CartItem[] {
  const updated = getCart().filter((i) => i.product.id !== productId);
  saveCart(updated);
  return updated;
}

export function updateQty(productId: string, qty: number): CartItem[] {
  if (qty < 1) return removeFromCart(productId);
  const updated = getCart().map((i) =>
    i.product.id === productId ? { ...i, qty } : i
  );
  saveCart(updated);
  return updated;
}

export function clearCart(): void {
  saveCart([]);
}

export function calcTotals(items: CartItem[]): CartTotals {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const gst = Math.round(subtotal * GST_RATE);
  const delivery = 0;
  const total = subtotal + gst + delivery;
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  return { subtotal, gst, delivery, total, itemCount };
}
