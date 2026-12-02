"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { saveOrder, Order } from "@/lib/orderStore";

export default function ConfirmedPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Pull the pending order saved by payment page and persist it
    const raw = sessionStorage.getItem("apd_pending_order");
    if (raw) {
      const o: Order = JSON.parse(raw);
      saveOrder(o);
      sessionStorage.removeItem("apd_pending_order");
      setOrder(o);
    }
    setTimeout(() => setShow(true), 100);
  }, []);

  const orderId = order?.id ?? "APD" + Date.now().toString().slice(-8).toUpperCase();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div
        className={`max-w-lg w-full text-center transition-all duration-700 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Success icon */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
          style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
        >
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>

        <h1 className="text-3xl font-extrabold mb-2" style={{ color: "#c2185b" }}>
          Order Confirmed! 🎀
        </h1>
        <p className="text-lg mb-1" style={{ color: "#e91e8c" }}>
          Thank you for shopping with APD Girls Boutique
        </p>
        <p className="text-sm mb-6" style={{ color: "#9e3a5a" }}>
          Your little one is going to look absolutely adorable! 💕
        </p>

        {/* Order ID card */}
        <div className="rounded-2xl border p-5 mb-6 text-left"
          style={{ background: "#fff", borderColor: "#fce4ec" }}>
          <div className="flex items-center justify-between mb-4 pb-4 border-b" style={{ borderColor: "#fce4ec" }}>
            <span className="font-semibold text-sm" style={{ color: "#c2185b" }}>Order ID</span>
            <span className="font-mono font-bold text-sm px-3 py-1 rounded-lg"
              style={{ background: "#fce4ec", color: "#c2185b" }}>
              #{orderId}
            </span>
          </div>

          {/* Items summary */}
          {order && order.items.length > 0 && (
            <div className="mb-4 pb-4 border-b space-y-2" style={{ borderColor: "#fce4ec" }}>
              {order.items.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <img src={product.image} alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    style={{ background: "#fdf2f8" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: "#3b0a1f" }}>{product.name}</p>
                    <p className="text-xs" style={{ color: "#9e3a5a" }}>Qty: {qty}</p>
                  </div>
                  <p className="text-xs font-bold" style={{ color: "#c2185b" }}>
                    ₹{(product.price * qty).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
              <div className="flex justify-between font-bold pt-2 text-sm" style={{ color: "#c2185b" }}>
                <span>Total Paid</span>
                <span>₹{order.totals.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          )}

          <div className="space-y-3 text-sm">
            {[
              { icon: "✅", title: "Payment Successful", sub: "Your payment has been processed securely" },
              { icon: "📦", title: "Order Being Packed",  sub: "We're carefully packing your order" },
              { icon: "🚚", title: "Free Delivery",       sub: "Expected delivery in 3–5 business days" },
            ].map((s) => (
              <div key={s.title} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "#fce4ec" }}>{s.icon}</span>
                <div>
                  <p className="font-semibold" style={{ color: "#3b0a1f" }}>{s.title}</p>
                  <p className="text-xs" style={{ color: "#9e3a5a" }}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email notice */}
        <div className="rounded-xl p-4 mb-8 text-sm flex items-center gap-3"
          style={{ background: "#fdf2f8", color: "#c2185b" }}>
          <span className="text-xl">📧</span>
          <p>Order confirmation will be sent to your registered email.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/products"
            className="px-8 py-3 rounded-xl text-white font-bold shadow-md hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}>
            Continue Shopping 🛍️
          </Link>
          <Link href="/"
            className="px-8 py-3 rounded-xl font-bold border-2 transition-colors"
            style={{ borderColor: "#fce4ec", color: "#c2185b" }}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
