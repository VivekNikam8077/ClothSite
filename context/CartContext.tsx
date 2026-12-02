"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import {
  CartItem,
  CartTotals,
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
  calcTotals,
  getCart,
} from "@/lib/cartStore";
import { Product } from "@/lib/store";

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  add: (product: Product) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load from localStorage once on mount
  useEffect(() => {
    setItems(getCart());
  }, []);

  const add = useCallback((product: Product) => {
    setItems(addToCart(product));
  }, []);

  const remove = useCallback((productId: string) => {
    setItems(removeFromCart(productId));
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setItems(updateQty(productId, qty));
  }, []);

  const clear = useCallback(() => {
    clearCart();
    setItems([]);
  }, []);

  const totals = calcTotals(items);

  return (
    <CartContext.Provider value={{ items, totals, add, remove, setQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
