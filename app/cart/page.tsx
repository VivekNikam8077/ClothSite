"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import LoginModal from "@/components/LoginModal";

export default function CartPage() {
  const { items, totals, remove, setQty } = useCart();
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const [showLogin, setShowLogin] = useState(false);

  function handleCheckout() {
    if (!isLoggedIn) {
      setShowLogin(true);   // force login popup
      return;
    }
    router.push("/checkout/address");
  }

  function handleLoginSuccess() {
    setShowLogin(false);
    router.push("/checkout/address");
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 flex flex-col items-center text-center">
        <div className="text-7xl mb-6">🛍️</div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#c2185b" }}>Your cart is empty</h1>
        <p className="mb-8 text-sm" style={{ color: "#e91e8c" }}>
          Add some adorable outfits for your little one!
        </p>
        <Link
          href="/products"
          className="px-8 py-3 rounded-xl text-white font-semibold shadow-md hover:opacity-90 transition-opacity"
          style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <>
      {showLogin && (
        <LoginModal
          onSuccess={handleLoginSuccess}
          onCancel={() => setShowLogin(false)}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl font-bold mb-8" style={{ color: "#c2185b" }}>
          Your Cart 🛍️
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Item list */}
          <div className="flex-1 flex flex-col gap-4">
            {items.map(({ product, qty }) => {
              const lineBase  = product.price * qty;
              const lineGst   = Math.round(lineBase * 0.18);
              const lineTotal = lineBase + lineGst;
              return (
                <div
                  key={product.id}
                  className="flex gap-4 rounded-2xl border p-4 shadow-sm"
                  style={{ background: "#fff", borderColor: "#fce4ec" }}
                >
                  <Link href={`/products/${product.id}`} className="flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 rounded-xl object-cover"
                      style={{ background: "#fdf2f8" }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/products/${product.id}`}>
                          <p className="font-semibold leading-snug hover:underline" style={{ color: "#3b0a1f" }}>
                            {product.name}
                          </p>
                        </Link>
                        <span
                          className="text-xs font-medium px-2 py-0.5 rounded-full mt-1 inline-block"
                          style={{ background: "#fce4ec", color: "#c2185b" }}
                        >
                          {product.category}
                        </span>
                      </div>
                      <button
                        onClick={() => remove(product.id)}
                        className="p-1.5 rounded-lg flex-shrink-0 hover:bg-red-50 transition-colors"
                        style={{ color: "#e53935" }}
                        title="Remove"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-2 text-xs space-y-0.5" style={{ color: "#9e3a5a" }}>
                      <p>Base: ₹{product.price.toLocaleString("en-IN")} × {qty} = ₹{lineBase.toLocaleString("en-IN")}</p>
                      <p>GST 18%: + ₹{lineGst.toLocaleString("en-IN")}</p>
                      <p className="font-bold text-sm" style={{ color: "#c2185b" }}>
                        Line Total: ₹{lineTotal.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-xs font-medium" style={{ color: "#c2185b" }}>Qty:</span>
                      <button
                        onClick={() => setQty(product.id, qty - 1)}
                        className="w-7 h-7 rounded-lg border font-bold flex items-center justify-center"
                        style={{ borderColor: "#fce4ec", color: "#c2185b" }}
                      >−</button>
                      <span className="w-7 text-center font-semibold text-sm" style={{ color: "#3b0a1f" }}>
                        {qty}
                      </span>
                      <button
                        onClick={() => setQty(product.id, qty + 1)}
                        className="w-7 h-7 rounded-lg border font-bold flex items-center justify-center"
                        style={{ borderColor: "#fce4ec", color: "#c2185b" }}
                      >+</button>
                    </div>
                  </div>
                </div>
              );
            })}

            <Link
              href="/products"
              className="text-sm font-medium flex items-center gap-1 w-fit mt-2"
              style={{ color: "#e91e8c" }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Continue Shopping
            </Link>
          </div>

          {/* Order summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div
              className="rounded-2xl border p-6 shadow-sm sticky top-20"
              style={{ background: "#fff", borderColor: "#fce4ec" }}
            >
              <h2 className="font-bold text-lg mb-5" style={{ color: "#c2185b" }}>Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between" style={{ color: "#9e3a5a" }}>
                  <span>Subtotal ({totals.itemCount} item{totals.itemCount !== 1 ? "s" : ""})</span>
                  <span>₹{totals.subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between" style={{ color: "#9e3a5a" }}>
                  <span>GST (18%)</span>
                  <span>₹{totals.gst.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between font-semibold" style={{ color: "#2e7d32" }}>
                  <span>Delivery</span>
                  <span>FREE 🚚</span>
                </div>
                <div
                  className="border-t pt-3 flex justify-between font-bold text-lg"
                  style={{ borderColor: "#fce4ec", color: "#c2185b" }}
                >
                  <span>Total</span>
                  <span>₹{totals.total.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-xs" style={{ color: "#ad1457", opacity: 0.6 }}>
                  Inclusive of all taxes · Free delivery
                </p>
              </div>

              <div
                className="mt-4 rounded-xl p-3 text-xs"
                style={{ background: "#fdf2f8", color: "#c2185b" }}
              >
                🧾 18% GST included as per Indian tax regulations.
              </div>

              {/* Login nudge shown when not logged in */}
              {!isLoggedIn && (
                <div
                  className="mt-4 rounded-xl p-3 text-xs flex items-center gap-2"
                  style={{ background: "#fff8e1", color: "#e65100", border: "1px solid #ffe0b2" }}
                >
                  <span className="text-base">🔐</span>
                  <span>You&apos;ll need to sign in before placing your order.</span>
                </div>
              )}

              <button
                onClick={handleCheckout}
                className="mt-5 w-full py-3 rounded-xl text-white font-bold text-base shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
              >
                {isLoggedIn ? "Proceed to Checkout" : "Sign in & Checkout"}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
