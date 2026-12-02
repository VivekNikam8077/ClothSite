"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Logo from "./Logo";

interface Props {
  onSuccess: () => void; // called after login — continue to checkout
  onCancel: () => void;  // called when user cancels — stay on cart
}

export default function LoginModal({ onSuccess, onCancel }: Props) {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [loading, setLoading] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, []);

  function set(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate(): boolean {
    const e: Partial<typeof form> = {};
    if (!form.name.trim())                   e.name  = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                             e.email = "Enter a valid email address";
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, "")))
                                             e.phone = "Enter a valid 10-digit number";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() });
      setLoading(false);
      onSuccess();
    }, 600);
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(60,0,30,0.55)", backdropFilter: "blur(4px)" }}
    >
      {/* Modal card */}
      <div
        className="w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
        style={{ background: "#fff" }}
      >
        {/* Header */}
        <div
          className="px-6 pt-7 pb-5 text-center relative"
          style={{ background: "linear-gradient(135deg, #fce4ec, #fdf2f8)" }}
        >
          {/* Cancel X */}
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ background: "#fce4ec", color: "#c2185b" }}
            aria-label="Cancel"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex justify-center mb-3">
            <Logo size={64} />
          </div>
          <h2 className="text-xl font-extrabold" style={{ color: "#c2185b" }}>
            Sign in to Continue
          </h2>
          <p className="text-sm mt-1" style={{ color: "#e91e8c" }}>
            Quick sign-in required to place your order 💕
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#c2185b" }}>
              Full Name <span style={{ color: "#e91e8c" }}>*</span>
            </label>
            <input
              ref={nameRef}
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Priya Sharma"
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition"
              style={{ borderColor: errors.name ? "#e53935" : "#fce4ec" }}
              onFocus={(e) => (e.target.style.borderColor = errors.name ? "#e53935" : "#e91e8c")}
              onBlur={(e) => (e.target.style.borderColor = errors.name ? "#e53935" : "#fce4ec")}
            />
            {errors.name && <p className="text-xs mt-1" style={{ color: "#e53935" }}>{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#c2185b" }}>
              Email Address <span style={{ color: "#e91e8c" }}>*</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition"
              style={{ borderColor: errors.email ? "#e53935" : "#fce4ec" }}
              onFocus={(e) => (e.target.style.borderColor = errors.email ? "#e53935" : "#e91e8c")}
              onBlur={(e) => (e.target.style.borderColor = errors.email ? "#e53935" : "#fce4ec")}
            />
            {errors.email && <p className="text-xs mt-1" style={{ color: "#e53935" }}>{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: "#c2185b" }}>
              Phone Number <span style={{ color: "#e91e8c" }}>*</span>
            </label>
            <div className="flex gap-2">
              <span
                className="flex items-center px-3 rounded-xl border text-sm font-medium flex-shrink-0"
                style={{ borderColor: "#fce4ec", color: "#c2185b", background: "#fdf2f8" }}
              >
                🇮🇳 +91
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="9876543210"
                className="flex-1 px-4 py-3 rounded-xl border text-sm outline-none transition"
                style={{ borderColor: errors.phone ? "#e53935" : "#fce4ec" }}
                onFocus={(e) => (e.target.style.borderColor = errors.phone ? "#e53935" : "#e91e8c")}
                onBlur={(e) => (e.target.style.borderColor = errors.phone ? "#e53935" : "#fce4ec")}
              />
            </div>
            {errors.phone && <p className="text-xs mt-1" style={{ color: "#e53935" }}>{errors.phone}</p>}
          </div>

          {/* Note */}
          <div
            className="rounded-xl px-4 py-3 text-xs flex items-start gap-2"
            style={{ background: "#fdf2f8", color: "#c2185b" }}
          >
            <span className="text-base flex-shrink-0">🔒</span>
            <p>
              Your details are saved only on this device and used solely for order confirmation.
              We never share your information.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition-opacity"
              style={loading
                ? { background: "#e0e0e0", cursor: "not-allowed" }
                : { background: "linear-gradient(135deg, #f06292, #c2185b)" }}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Signing in…
                </>
              ) : (
                "Continue to Checkout →"
              )}
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full py-3 rounded-xl text-sm font-semibold border-2 transition-colors"
              style={{ borderColor: "#fce4ec", color: "#ad1457" }}
            >
              Cancel — Stay in Cart
            </button>
          </div>

          <p className="text-center text-xs" style={{ color: "#ad1457", opacity: 0.6 }}>
            Sign-in is required to place an order
          </p>
        </form>
      </div>
    </div>
  );
}
