import { CartItem, CartTotals } from "./cartStore";
import { UserSession } from "./authStore";

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  placedAt: string;          // ISO timestamp
  customer: UserSession;
  address: {
    fullName: string;
    phone: string;
    pincode: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
  };
  items: CartItem[];
  totals: CartTotals;
  paymentMethod: string;
  status: OrderStatus;
}

const ORDERS_KEY = "apd_orders";

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(ORDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  if (typeof window === "undefined") return;
  const existing = getOrders();
  // newest first
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...existing]));
}

export function updateOrderStatus(orderId: string, status: OrderStatus): void {
  if (typeof window === "undefined") return;
  const updated = getOrders().map((o) =>
    o.id === orderId ? { ...o, status } : o
  );
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
}

export function clearOrders(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ORDERS_KEY);
}

export function generateOrderId(): string {
  return "APD" + Date.now().toString().slice(-8).toUpperCase();
}
