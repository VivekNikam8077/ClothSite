"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Puducherry",
];

interface Address {
  fullName: string;
  phone: string;
  pincode: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
}

const empty: Address = {
  fullName: "", phone: "", pincode: "",
  addressLine1: "", addressLine2: "", city: "", state: "",
};

export default function AddressPage() {
  const router = useRouter();
  const { totals, items } = useCart();
  const [form, setForm] = useState<Address>(empty);
  const [errors, setErrors] = useState<Partial<Address>>({});

  if (items.length === 0) {
    router.replace("/cart");
    return null;
  }

  function set(field: keyof Address, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate(): boolean {
    const e: Partial<Address> = {};
    if (!form.fullName.trim())       e.fullName     = "Required";
    if (!/^\d{10}$/.test(form.phone)) e.phone       = "Enter valid 10-digit number";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode    = "Enter valid 6-digit pincode";
    if (!form.addressLine1.trim())   e.addressLine1 = "Required";
    if (!form.city.trim())           e.city         = "Required";
    if (!form.state)                 e.state        = "Select a state";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // Save address to sessionStorage so payment page can read it
    sessionStorage.setItem("apd_address", JSON.stringify(form));
    router.push("/checkout/payment");
  }

  const inputClass = "w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition";
  const inputStyle = { borderColor: "#fce4ec" };
  const focusStyle = { borderColor: "#e91e8c" };

  function Field({
    label, field, type = "text", placeholder, required = true,
  }: { label: string; field: keyof Address; type?: string; placeholder?: string; required?: boolean }) {
    return (
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: "#c2185b" }}>
          {label}{required && <span style={{ color: "#e91e8c" }}> *</span>}
        </label>
        <input
          type={type}
          value={form[field]}
          onChange={(e) => set(field, e.target.value)}
          placeholder={placeholder}
          className={inputClass}
          style={{ ...inputStyle, borderColor: errors[field] ? "#e53935" : "#fce4ec" }}
          onFocus={(e) => (e.target.style.borderColor = errors[field] ? "#e53935" : "#e91e8c")}
          onBlur={(e) => (e.target.style.borderColor = errors[field] ? "#e53935" : "#fce4ec")}
        />
        {errors[field] && (
          <p className="text-xs mt-1" style={{ color: "#e53935" }}>{errors[field]}</p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-10 text-sm font-medium">
        {["Cart", "Address", "Payment", "Confirmed"].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
              style={i === 1
                ? { background: "#c2185b", color: "#fff" }
                : i < 1
                ? { background: "#fce4ec", color: "#c2185b" }
                : { background: "#fce4ec", color: "#ad1457", opacity: 0.5 }}
            >
              {i < 1 ? "✓" : i + 1}
            </div>
            <span style={{ color: i === 1 ? "#c2185b" : i < 1 ? "#c2185b" : "#ad1457", opacity: i > 1 ? 0.5 : 1 }}>
              {step}
            </span>
            {i < 3 && <div className="w-6 h-px flex-shrink-0" style={{ background: "#fce4ec" }} />}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1">
          <div
            className="rounded-2xl border p-6 shadow-sm"
            style={{ background: "#fff", borderColor: "#fce4ec" }}
          >
            <h2 className="font-bold text-xl mb-6" style={{ color: "#c2185b" }}>
              Delivery Address 📦
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" field="fullName" placeholder="Priya Sharma" />
              <Field label="Phone Number" field="phone" type="tel" placeholder="9876543210" />
              <div className="sm:col-span-2">
                <Field label="Address Line 1" field="addressLine1" placeholder="House no, Building, Street" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1" style={{ color: "#c2185b" }}>
                  Address Line 2 <span style={{ color: "#ad1457", opacity: 0.6 }}>(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.addressLine2}
                  onChange={(e) => set("addressLine2", e.target.value)}
                  placeholder="Landmark, Area (optional)"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                />
              </div>
              <Field label="City" field="city" placeholder="Mumbai" />
              <Field label="Pincode" field="pincode" placeholder="400001" />
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1" style={{ color: "#c2185b" }}>
                  State <span style={{ color: "#e91e8c" }}>*</span>
                </label>
                <select
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                  className={inputClass}
                  style={{ borderColor: errors.state ? "#e53935" : "#fce4ec", background: "#fff" }}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = errors.state ? "#e53935" : "#fce4ec")}
                >
                  <option value="">Select state…</option>
                  {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && (
                  <p className="text-xs mt-1" style={{ color: "#e53935" }}>{errors.state}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-3 rounded-xl text-white font-bold text-base shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
            >
              Continue to Payment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </form>

        {/* Summary sidebar */}
        <div className="lg:w-72 flex-shrink-0">
          <div
            className="rounded-2xl border p-5 shadow-sm sticky top-20"
            style={{ background: "#fff", borderColor: "#fce4ec" }}
          >
            <h3 className="font-bold text-base mb-4" style={{ color: "#c2185b" }}>Order Summary</h3>
            <div className="space-y-2 text-sm mb-4" style={{ color: "#9e3a5a" }}>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{totals.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{totals.gst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between font-semibold" style={{ color: "#2e7d32" }}>
                <span>Delivery</span>
                <span>FREE</span>
              </div>
            </div>
            <div
              className="border-t pt-3 flex justify-between font-bold text-lg"
              style={{ borderColor: "#fce4ec", color: "#c2185b" }}
            >
              <span>Total</span>
              <span>₹{totals.total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
