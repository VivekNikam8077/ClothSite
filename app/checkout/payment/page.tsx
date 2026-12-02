"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { generateOrderId } from "@/lib/orderStore";

type PayMethod = "upi" | "card" | "netbanking" | "cod";

export default function PaymentPage() {
  const router = useRouter();
  const { totals, items, clear } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState<Record<string, string> | null>(null);
  const [method, setMethod] = useState<PayMethod>("upi");
  const [processing, setProcessing] = useState(false);
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [bank, setBank] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("apd_address");
    if (!stored) { router.replace("/checkout/address"); return; }
    setAddress(JSON.parse(stored));
  }, [router]);

  if (items.length === 0) { router.replace("/cart"); return null; }
  if (!address) return null;

  function formatCard(val: string) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  }

  function handlePay() {
    setProcessing(true);
    // Build the full order snapshot and store it for the confirmed page to persist
    const order = {
      id: generateOrderId(),
      placedAt: new Date().toISOString(),
      customer: user ?? { name: "Guest", email: "", phone: "" },
      address,
      items,
      totals,
      paymentMethod: method,
      status: "pending",
    };
    sessionStorage.setItem("apd_pending_order", JSON.stringify(order));

    setTimeout(() => {
      clear();
      sessionStorage.removeItem("apd_address");
      router.push("/checkout/confirmed");
    }, 2500);
  }

  const methodTab = (m: PayMethod, label: string, icon: string) => (
    <button
      onClick={() => setMethod(m)}
      className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-xs font-semibold transition-all"
      style={method === m
        ? { borderColor: "#c2185b", background: "#fce4ec", color: "#c2185b" }
        : { borderColor: "#fce4ec", color: "#ad1457" }}
    >
      <span className="text-xl">{icon}</span>
      {label}
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-10 text-sm font-medium">
        {["Cart", "Address", "Payment", "Confirmed"].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
              style={i === 2
                ? { background: "#c2185b", color: "#fff" }
                : i < 2
                ? { background: "#fce4ec", color: "#c2185b" }
                : { background: "#fce4ec", color: "#ad1457", opacity: 0.5 }}
            >
              {i < 2 ? "✓" : i + 1}
            </div>
            <span style={{ color: i === 2 ? "#c2185b" : i < 2 ? "#c2185b" : "#ad1457", opacity: i > 2 ? 0.5 : 1 }}>
              {step}
            </span>
            {i < 3 && <div className="w-6 h-px flex-shrink-0" style={{ background: "#fce4ec" }} />}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Payment panel */}
        <div className="flex-1">
          <div className="rounded-2xl border shadow-sm overflow-hidden"
            style={{ background: "#fff", borderColor: "#fce4ec" }}>

            {/* Razorpay-style header */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ background: "linear-gradient(90deg, #072654, #1a3a7c)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Razorpay</p>
                  <p className="text-blue-200 text-xs">Secure Payment Gateway</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-xs">Amount to pay</p>
                <p className="text-white font-extrabold text-lg">₹{totals.total.toLocaleString("en-IN")}</p>
              </div>
            </div>

            {/* Merchant info */}
            <div
              className="px-6 py-3 flex items-center gap-3 border-b text-sm"
              style={{ background: "#f8f9ff", borderColor: "#e8ecff", color: "#072654" }}
            >
              <img src="/logo.png" alt="APD" className="w-8 h-8 rounded-full" />
              <div>
                <p className="font-semibold">APD Girls Boutique</p>
                <p className="text-xs opacity-60">Order · {items.length} item{items.length > 1 ? "s" : ""}</p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-xs text-green-600 font-semibold">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                256-bit SSL
              </div>
            </div>

            <div className="p-6">
              {/* Method selector */}
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "#9e3a5a" }}>
                Choose Payment Method
              </p>
              <div className="grid grid-cols-4 gap-2 mb-6">
                {methodTab("upi",        "UPI",         "📱")}
                {methodTab("card",       "Card",        "💳")}
                {methodTab("netbanking","Net Banking",  "🏦")}
                {methodTab("cod",        "Cash on Delivery", "💵")}
              </div>

              {/* UPI */}
              {method === "upi" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>
                      UPI ID
                    </label>
                    <input
                      type="text"
                      value={upi}
                      onChange={(e) => setUpi(e.target.value)}
                      placeholder="yourname@upi"
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition"
                      style={{ borderColor: "#fce4ec" }}
                      onFocus={(e) => (e.target.style.borderColor = "#072654")}
                      onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                    />
                  </div>
                  <div
                    className="rounded-xl p-3 text-xs flex items-center gap-2"
                    style={{ background: "#f0f4ff", color: "#072654" }}
                  >
                    <span className="text-base">💡</span>
                    Supported: GPay, PhonePe, Paytm, BHIM, any UPI app
                  </div>
                </div>
              )}

              {/* Card */}
              {method === "card" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>Card Number</label>
                    <input
                      type="text"
                      value={card.number}
                      onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition font-mono tracking-widest"
                      style={{ borderColor: "#fce4ec" }}
                      onFocus={(e) => (e.target.style.borderColor = "#072654")}
                      onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>Name on Card</label>
                    <input
                      type="text"
                      value={card.name}
                      onChange={(e) => setCard({ ...card, name: e.target.value })}
                      placeholder="PRIYA SHARMA"
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition uppercase"
                      style={{ borderColor: "#fce4ec" }}
                      onFocus={(e) => (e.target.style.borderColor = "#072654")}
                      onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>Expiry</label>
                      <input
                        type="text"
                        value={card.expiry}
                        onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition font-mono"
                        style={{ borderColor: "#fce4ec" }}
                        onFocus={(e) => (e.target.style.borderColor = "#072654")}
                        onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>CVV</label>
                      <input
                        type="password"
                        value={card.cvv}
                        onChange={(e) => setCard({ ...card, cvv: e.target.value.slice(0, 4) })}
                        placeholder="•••"
                        maxLength={4}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition font-mono"
                        style={{ borderColor: "#fce4ec" }}
                        onFocus={(e) => (e.target.style.borderColor = "#072654")}
                        onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking */}
              {method === "netbanking" && (
                <div className="space-y-4">
                  <p className="text-sm font-medium mb-2" style={{ color: "#c2185b" }}>Select your bank</p>
                  <div className="grid grid-cols-3 gap-2">
                    {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB"].map((b) => (
                      <button
                        key={b}
                        onClick={() => setBank(b)}
                        className="py-2.5 px-3 rounded-xl border-2 text-sm font-semibold transition-all"
                        style={bank === b
                          ? { borderColor: "#072654", background: "#f0f4ff", color: "#072654" }
                          : { borderColor: "#fce4ec", color: "#ad1457" }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>
                      Or search other banks
                    </label>
                    <input
                      type="text"
                      placeholder="Search bank name…"
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition"
                      style={{ borderColor: "#fce4ec" }}
                      onFocus={(e) => (e.target.style.borderColor = "#072654")}
                      onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                    />
                  </div>
                </div>
              )}

              {/* COD */}
              {method === "cod" && (
                <div
                  className="rounded-xl p-5 text-sm space-y-2"
                  style={{ background: "#fdf2f8", color: "#9e3a5a" }}
                >
                  <p className="font-semibold text-base" style={{ color: "#c2185b" }}>
                    💵 Cash on Delivery
                  </p>
                  <p>Pay ₹{totals.total.toLocaleString("en-IN")} in cash when your order arrives.</p>
                  <p className="text-xs opacity-70">Available across India · No extra charges</p>
                </div>
              )}

              {/* Pay button */}
              <button
                onClick={handlePay}
                disabled={processing}
                className="mt-6 w-full py-3.5 rounded-xl text-white font-bold text-base shadow-lg flex items-center justify-center gap-3 transition-opacity"
                style={processing
                  ? { background: "#9e9e9e", cursor: "not-allowed" }
                  : { background: "linear-gradient(90deg, #072654, #1a3a7c)" }}
              >
                {processing ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing Payment…
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                    Pay ₹{totals.total.toLocaleString("en-IN")} Securely
                  </>
                )}
              </button>

              <p className="text-center text-xs mt-3" style={{ color: "#9e3a5a", opacity: 0.6 }}>
                🔒 Payments are secured by Razorpay · 256-bit SSL encryption
              </p>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="lg:w-72 flex-shrink-0 space-y-4">

          {/* Order summary */}
          <div className="rounded-2xl border p-5 shadow-sm"
            style={{ background: "#fff", borderColor: "#fce4ec" }}>
            <h3 className="font-bold text-base mb-4" style={{ color: "#c2185b" }}>Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-3 items-center">
                  <img src={product.image} alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    style={{ background: "#fdf2f8" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: "#3b0a1f" }}>{product.name}</p>
                    <p className="text-xs" style={{ color: "#9e3a5a" }}>Qty: {qty}</p>
                  </div>
                  <p className="text-xs font-bold flex-shrink-0" style={{ color: "#c2185b" }}>
                    ₹{(product.price * qty).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-1.5 text-sm" style={{ borderColor: "#fce4ec" }}>
              <div className="flex justify-between" style={{ color: "#9e3a5a" }}>
                <span>Subtotal</span><span>₹{totals.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between" style={{ color: "#9e3a5a" }}>
                <span>GST 18%</span><span>₹{totals.gst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between font-semibold" style={{ color: "#2e7d32" }}>
                <span>Delivery</span><span>FREE</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1 border-t"
                style={{ borderColor: "#fce4ec", color: "#c2185b" }}>
                <span>Total</span><span>₹{totals.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {/* Delivery address */}
          <div className="rounded-2xl border p-5 shadow-sm"
            style={{ background: "#fff", borderColor: "#fce4ec" }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: "#c2185b" }}>Delivering to</h3>
            <p className="font-semibold text-sm" style={{ color: "#3b0a1f" }}>{address.fullName}</p>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: "#9e3a5a" }}>
              {address.addressLine1}
              {address.addressLine2 ? `, ${address.addressLine2}` : ""},<br />
              {address.city}, {address.state} – {address.pincode}
            </p>
            <p className="text-xs mt-1" style={{ color: "#9e3a5a" }}>📱 {address.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
