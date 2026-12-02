"use client";

import { useEffect, useRef, useState } from "react";
import {
  getProducts, saveProducts,
  getContactInfo, saveContactInfo,
  Product, ContactInfo,
  defaultProducts, defaultContactInfo,
} from "@/lib/store";
import {
  getOrders, updateOrderStatus, clearOrders,
  Order, OrderStatus,
} from "@/lib/orderStore";
import Logo from "@/components/Logo";

type Tab = "products" | "orders" | "contact";

function generateId() {
  return Date.now().toString();
}

const emptyProduct: Omit<Product, "id"> = {
  name: "", price: 0, description: "", image: "", category: "", inStock: true,
};

/* ── Image upload helper — converts file to base64 data URL ── */
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ── Inline field component ── */
function Field({
  label, value, onChange, type = "text", placeholder, required = false, rows,
}: {
  label: string; value: string | number; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean; rows?: number;
}) {
  const base = "w-full px-3 py-2 rounded-xl border text-sm outline-none transition";
  const style = { borderColor: "#fce4ec" };
  const focus = (e: React.FocusEvent<HTMLElement>) =>
    ((e.target as HTMLElement).style.borderColor = "#e91e8c");
  const blur = (e: React.FocusEvent<HTMLElement>) =>
    ((e.target as HTMLElement).style.borderColor = "#fce4ec");

  if (rows) {
    return (
      <div>
        <label className="block text-xs font-semibold mb-1" style={{ color: "#c2185b" }}>
          {label}{required && <span style={{ color: "#e91e8c" }}> *</span>}
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={base + " resize-none"}
          style={style}
          onFocus={focus}
          onBlur={blur}
        />
      </div>
    );
  }
  return (
    <div>
      <label className="block text-xs font-semibold mb-1" style={{ color: "#c2185b" }}>
        {label}{required && <span style={{ color: "#e91e8c" }}> *</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={base}
        style={style}
        onFocus={focus}
        onBlur={blur}
      />
    </div>
  );
}

/* ── Product form used for both Add and Edit ── */
function ProductForm({
  data, onChange, onSave, onCancel, saveLabel,
}: {
  data: Omit<Product, "id"> | Product;
  onChange: (field: string, value: string | number | boolean) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await readFileAsDataURL(file);
      onChange("image", dataUrl);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {/* Image upload — full width */}
      <div className="md:col-span-2">
        <label className="block text-xs font-semibold mb-2" style={{ color: "#c2185b" }}>
          Product Photo *
        </label>
        <div className="flex gap-4 items-start">
          {/* Preview */}
          <div
            className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border flex items-center justify-center"
            style={{ background: "#fdf2f8", borderColor: "#fce4ec" }}
          >
            {data.image ? (
              <img src={data.image} alt="preview" className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl opacity-30">📷</span>
            )}
          </div>
          {/* Upload controls */}
          <div className="flex-1 space-y-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors"
              style={{ borderColor: "#e91e8c", color: "#e91e8c", background: "#fff" }}
            >
              {uploading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Uploading…
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                  Upload Photo from Device
                </>
              )}
            </button>
            <p className="text-xs" style={{ color: "#ad1457", opacity: 0.7 }}>
              JPG, PNG, WEBP — uploaded photo is stored locally in browser
            </p>
            {/* Or use a path/URL */}
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: "#ad1457" }}>or enter path:</span>
              <input
                type="text"
                value={data.image.startsWith("data:") ? "" : data.image}
                onChange={(e) => onChange("image", e.target.value)}
                placeholder="/products/product6.jpg"
                className="flex-1 px-3 py-1.5 rounded-lg border text-xs outline-none"
                style={{ borderColor: "#fce4ec" }}
                onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
              />
            </div>
          </div>
        </div>
      </div>

      <Field label="Product Name" value={data.name}
        onChange={(v) => onChange("name", v)} placeholder="e.g. Floral Frock" required />

      <Field label="Price (₹)" value={data.price} type="number"
        onChange={(v) => onChange("price", Number(v))} placeholder="999" required />

      <Field label="Category" value={data.category}
        onChange={(v) => onChange("category", v)} placeholder="e.g. Frocks" required />

      <div className="flex items-center gap-3 pt-5">
        <input
          type="checkbox"
          id="inStock"
          checked={data.inStock}
          onChange={(e) => onChange("inStock", e.target.checked)}
          className="w-4 h-4"
          style={{ accentColor: "#e91e8c" }}
        />
        <label htmlFor="inStock" className="text-sm font-semibold" style={{ color: "#c2185b" }}>
          In Stock
        </label>
      </div>

      <div className="md:col-span-2">
        <Field label="Description" value={data.description}
          onChange={(v) => onChange("description", v)}
          placeholder="Describe the outfit…" required rows={3} />
      </div>

      <div className="md:col-span-2 flex gap-3 pt-1">
        <button
          type="button"
          onClick={onSave}
          className="px-6 py-2.5 text-white rounded-xl font-bold text-sm shadow-sm hover:opacity-90 transition-opacity"
          style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
        >
          {saveLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 rounded-xl font-semibold text-sm border"
          style={{ borderColor: "#fce4ec", color: "#c2185b" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ══════════════════ MAIN ADMIN PAGE ══════════════════ */
export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [contact, setContact] = useState<ContactInfo>(defaultContactInfo);
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>(emptyProduct);
  const [productSaved, setProductSaved] = useState(false);
  const [contactSaved, setContactSaved] = useState(false);

  useEffect(() => {
    setProducts(getProducts());
    setContact(getContactInfo());
    setOrders(getOrders());
  }, []);

  function flash(setter: (v: boolean) => void) {
    setter(true);
    setTimeout(() => setter(false), 2500);
  }

  function persist(updated: Product[]) {
    setProducts(updated);
    saveProducts(updated);
  }

  /* ── Add ── */
  function handleAdd() {
    if (!newProduct.name.trim() || !newProduct.image) return;
    const p: Product = { id: generateId(), ...newProduct };
    // New products go to the TOP so they appear first on home page
    const updated = [p, ...products];
    persist(updated);
    setAdding(false);
    setNewProduct(emptyProduct);
    flash(setProductSaved);
  }

  /* ── Save edit ── */
  function handleSaveEdit() {
    if (!editingData) return;
    persist(products.map((p) => (p.id === editingData.id ? editingData : p)));
    setEditingId(null);
    setEditingData(null);
    flash(setProductSaved);
  }

  /* ── Delete ── */
  function handleDelete(id: string) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    persist(products.filter((p) => p.id !== id));
  }

  /* ── Move up / down ── */
  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= products.length) return;
    const updated = [...products];
    [updated[index], updated[target]] = [updated[target], updated[index]];
    persist(updated);
  }

  /* ── Orders ── */
  function handleStatusChange(orderId: string, status: OrderStatus) {
    updateOrderStatus(orderId, status);
    setOrders(getOrders());
  }

  function handleClearOrders() {
    if (!confirm("Clear ALL orders? This cannot be undone.")) return;
    clearOrders();
    setOrders([]);
  }

  /* ── Contact ── */
  function handleSaveContact() {
    saveContactInfo(contact);
    flash(setContactSaved);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Logo size={44} />
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: "#c2185b" }}>Admin Panel</h1>
          <p className="text-xs" style={{ color: "#e91e8c" }}>
            APD Girls Boutique — manage products &amp; store info
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl mb-8 w-fit" style={{ background: "#fce4ec" }}>
        {(["products", "orders", "contact"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all relative"
            style={tab === t
              ? { background: "#fff", color: "#c2185b", boxShadow: "0 1px 4px rgba(194,24,91,0.15)" }
              : { color: "#e91e8c" }}
          >
            {t === "products" ? "Products" : t === "orders" ? (
              <span className="flex items-center gap-1.5">
                Orders
                {orders.length > 0 && (
                  <span className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white"
                    style={{ background: "#c2185b" }}>
                    {orders.length > 9 ? "9+" : orders.length}
                  </span>
                )}
              </span>
            ) : "Contact Info"}
          </button>
        ))}
      </div>

      {/* ════════ PRODUCTS TAB ════════ */}
      {tab === "products" && (
        <div>
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
            <h2 className="font-bold text-lg" style={{ color: "#c2185b" }}>
              Products
              <span className="ml-2 text-sm font-normal" style={{ color: "#e91e8c" }}>
                ({products.length} total · first 3 shown on home page)
              </span>
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (!confirm("Reset all products to defaults?")) return;
                  persist(defaultProducts);
                }}
                className="text-xs px-3 py-2 rounded-lg border"
                style={{ borderColor: "#fce4ec", color: "#e91e8c" }}
              >
                Reset Defaults
              </button>
              <button
                onClick={() => { setAdding(true); setEditingId(null); }}
                className="text-sm px-4 py-2 rounded-xl text-white font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity shadow-sm"
                style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add Product
              </button>
            </div>
          </div>

          {/* Save flash */}
          {productSaved && (
            <div className="mb-4 px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
              style={{ background: "#fce4ec", color: "#c2185b", border: "1px solid #f8bbd0" }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Saved! Changes are live on the site 🎀
            </div>
          )}

          {/* Add form */}
          {adding && (
            <div className="mb-6 rounded-2xl border p-5 shadow-sm"
              style={{ background: "#fdf2f8", borderColor: "#f8bbd0" }}>
              <h3 className="font-bold mb-5 flex items-center gap-2" style={{ color: "#c2185b" }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                New Product
              </h3>
              <ProductForm
                data={newProduct}
                onChange={(f, v) => setNewProduct({ ...newProduct, [f]: v })}
                onSave={handleAdd}
                onCancel={() => { setAdding(false); setNewProduct(emptyProduct); }}
                saveLabel="Add Product"
              />
            </div>
          )}

          {/* Product rows */}
          <div className="flex flex-col gap-3">
            {products.length === 0 && (
              <div className="text-center py-16 rounded-2xl border"
                style={{ color: "#e91e8c", borderColor: "#fce4ec", background: "#fdf2f8" }}>
                <div className="text-5xl mb-3 opacity-30">🎀</div>
                <p className="font-semibold">No products yet. Click &quot;Add Product&quot; to start.</p>
              </div>
            )}

            {products.map((p, index) => (
              <div key={p.id} className="rounded-2xl border overflow-hidden shadow-sm"
                style={{ background: "#fff", borderColor: "#fce4ec" }}>

                {editingId === p.id ? (
                  /* ── Edit form ── */
                  <div className="p-5">
                    <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: "#c2185b" }}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                      </svg>
                      Editing: {p.name}
                    </h3>
                    <ProductForm
                      data={editingData!}
                      onChange={(f, v) => setEditingData({ ...editingData!, [f]: v })}
                      onSave={handleSaveEdit}
                      onCancel={() => { setEditingId(null); setEditingData(null); }}
                      saveLabel="Save Changes"
                    />
                  </div>
                ) : (
                  /* ── List row ── */
                  <div className="flex gap-3 items-start p-4">

                    {/* Position badge */}
                    <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-1">
                      <span className="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                        style={{ background: "#fce4ec", color: "#c2185b" }}>
                        {index + 1}
                      </span>
                      <button onClick={() => move(index, -1)} disabled={index === 0}
                        title="Move up"
                        className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors disabled:opacity-20"
                        style={{ background: "#fdf2f8", color: "#c2185b" }}>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                        </svg>
                      </button>
                      <button onClick={() => move(index, 1)} disabled={index === products.length - 1}
                        title="Move down"
                        className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors disabled:opacity-20"
                        style={{ background: "#fdf2f8", color: "#c2185b" }}>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      </button>
                    </div>

                    {/* Image */}
                    <img src={p.image} alt={p.name}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                      style={{ background: "#fdf2f8" }}
                      onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' fill='%23fce4ec'%3E%3Crect width='80' height='80' rx='12'/%3E%3Ctext x='50%25' y='55%25' font-size='28' text-anchor='middle' dominant-baseline='middle'%3E📷%3C/text%3E%3C/svg%3E"; }}
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <p className="font-bold leading-snug" style={{ color: "#3b0a1f" }}>{p.name}</p>
                          <p className="text-xs mt-0.5" style={{ color: "#e91e8c" }}>{p.category}</p>
                        </div>
                        <span className="font-extrabold text-base flex-shrink-0" style={{ color: "#c2185b" }}>
                          ₹{p.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-xs line-clamp-2 mt-1" style={{ color: "#9e3a5a" }}>{p.description}</p>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={p.inStock
                            ? { background: "#fce4ec", color: "#c2185b" }
                            : { background: "#ffeef0", color: "#e53935" }}>
                          {p.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                        {index < 3 && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: "#fff9c4", color: "#f57f17" }}>
                            ★ Shown on Home
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button
                        onClick={() => { setEditingId(p.id); setEditingData({ ...p }); setAdding(false); }}
                        className="px-3 py-1.5 text-xs rounded-lg border font-semibold"
                        style={{ borderColor: "#fce4ec", color: "#c2185b" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="px-3 py-1.5 text-xs rounded-lg border font-semibold"
                        style={{ borderColor: "#ffeef0", color: "#e53935" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {products.length > 0 && (
            <p className="mt-4 text-xs text-center" style={{ color: "#ad1457", opacity: 0.6 }}>
              ↑↓ Use arrows to reorder · Products #1–3 appear as Featured on the home page
            </p>
          )}
        </div>
      )}

      {/* ════════ ORDERS TAB ════════ */}
      {tab === "orders" && (
        <div>
          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Orders",   value: orders.length,                                        color: "#c2185b", bg: "#fce4ec" },
              { label: "Total Revenue",  value: "₹" + orders.reduce((s, o) => s + o.totals.total, 0).toLocaleString("en-IN"), color: "#1b5e20", bg: "#e8f5e9" },
              { label: "Pending",        value: orders.filter((o) => o.status === "pending").length,  color: "#e65100", bg: "#fff3e0" },
              { label: "Delivered",      value: orders.filter((o) => o.status === "delivered").length,color: "#1565c0", bg: "#e3f2fd" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border p-4 text-center shadow-sm"
                style={{ background: s.bg, borderColor: s.bg }}>
                <p className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs font-semibold mt-0.5" style={{ color: s.color, opacity: 0.75 }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h2 className="font-bold text-lg" style={{ color: "#c2185b" }}>
              Received Orders
              <span className="ml-2 text-sm font-normal" style={{ color: "#e91e8c" }}>
                (newest first)
              </span>
            </h2>
            {orders.length > 0 && (
              <button onClick={handleClearOrders}
                className="text-xs px-3 py-2 rounded-lg border"
                style={{ borderColor: "#ffeef0", color: "#e53935" }}>
                Clear All Orders
              </button>
            )}
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-20 rounded-2xl border"
              style={{ color: "#e91e8c", borderColor: "#fce4ec", background: "#fdf2f8" }}>
              <div className="text-5xl mb-3 opacity-30">📦</div>
              <p className="font-semibold">No orders yet.</p>
              <p className="text-xs mt-1 opacity-60">Orders will appear here once customers place them.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {orders.map((order) => {
                const isExpanded = expandedOrder === order.id;
                const statusColors: Record<OrderStatus, { bg: string; color: string }> = {
                  pending:    { bg: "#fff3e0", color: "#e65100" },
                  processing: { bg: "#e3f2fd", color: "#1565c0" },
                  shipped:    { bg: "#f3e5f5", color: "#6a1b9a" },
                  delivered:  { bg: "#e8f5e9", color: "#1b5e20" },
                  cancelled:  { bg: "#ffeef0", color: "#c62828" },
                };
                const sc = statusColors[order.status];

                return (
                  <div key={order.id} className="rounded-2xl border overflow-hidden shadow-sm"
                    style={{ background: "#fff", borderColor: "#fce4ec" }}>

                    {/* Order header row */}
                    <div className="flex flex-wrap items-center gap-3 p-4 cursor-pointer"
                      onClick={() => setExpandedOrder(isExpanded ? null : order.id)}>

                      {/* Expand chevron */}
                      <svg
                        className="w-4 h-4 flex-shrink-0 transition-transform"
                        style={{ color: "#c2185b", transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}
                        fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>

                      {/* Order ID + date */}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm font-mono" style={{ color: "#c2185b" }}>
                          #{order.id}
                        </p>
                        <p className="text-xs" style={{ color: "#9e3a5a" }}>
                          {new Date(order.placedAt).toLocaleString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric",
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </p>
                      </div>

                      {/* Customer */}
                      <div className="hidden sm:block min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ color: "#3b0a1f" }}>
                          {order.customer.name}
                        </p>
                        <p className="text-xs truncate" style={{ color: "#9e3a5a" }}>
                          {order.customer.phone}
                        </p>
                      </div>

                      {/* Total */}
                      <p className="font-extrabold text-base flex-shrink-0" style={{ color: "#c2185b" }}>
                        ₹{order.totals.total.toLocaleString("en-IN")}
                      </p>

                      {/* Status badge */}
                      <span className="text-xs font-bold px-3 py-1 rounded-full capitalize flex-shrink-0"
                        style={{ background: sc.bg, color: sc.color }}>
                        {order.status}
                      </span>
                    </div>

                    {/* Expanded detail */}
                    {isExpanded && (
                      <div className="border-t px-4 pb-5 pt-4 space-y-5"
                        style={{ borderColor: "#fce4ec", background: "#fdf2f8" }}>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                          {/* Customer info */}
                          <div className="rounded-xl p-4 border"
                            style={{ background: "#fff", borderColor: "#fce4ec" }}>
                            <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#c2185b" }}>
                              Customer
                            </p>
                            <p className="font-semibold text-sm" style={{ color: "#3b0a1f" }}>{order.customer.name}</p>
                            <p className="text-xs mt-0.5" style={{ color: "#9e3a5a" }}>{order.customer.email}</p>
                            <p className="text-xs" style={{ color: "#9e3a5a" }}>{order.customer.phone}</p>
                          </div>

                          {/* Delivery address */}
                          <div className="rounded-xl p-4 border"
                            style={{ background: "#fff", borderColor: "#fce4ec" }}>
                            <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#c2185b" }}>
                              Deliver To
                            </p>
                            <p className="font-semibold text-sm" style={{ color: "#3b0a1f" }}>{order.address.fullName}</p>
                            <p className="text-xs leading-relaxed mt-0.5" style={{ color: "#9e3a5a" }}>
                              {order.address.addressLine1}
                              {order.address.addressLine2 ? `, ${order.address.addressLine2}` : ""},{" "}
                              {order.address.city}, {order.address.state} – {order.address.pincode}
                            </p>
                            <p className="text-xs mt-0.5" style={{ color: "#9e3a5a" }}>📱 {order.address.phone}</p>
                          </div>

                          {/* Payment summary */}
                          <div className="rounded-xl p-4 border"
                            style={{ background: "#fff", borderColor: "#fce4ec" }}>
                            <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#c2185b" }}>
                              Payment
                            </p>
                            <p className="text-xs capitalize mb-2" style={{ color: "#9e3a5a" }}>
                              Via: <span className="font-semibold">{order.paymentMethod.toUpperCase()}</span>
                            </p>
                            <div className="space-y-1 text-xs" style={{ color: "#9e3a5a" }}>
                              <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{order.totals.subtotal.toLocaleString("en-IN")}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>GST 18%</span>
                                <span>₹{order.totals.gst.toLocaleString("en-IN")}</span>
                              </div>
                              <div className="flex justify-between font-semibold" style={{ color: "#2e7d32" }}>
                                <span>Delivery</span><span>FREE</span>
                              </div>
                              <div className="flex justify-between font-bold pt-1 border-t text-sm"
                                style={{ borderColor: "#fce4ec", color: "#c2185b" }}>
                                <span>Total</span>
                                <span>₹{order.totals.total.toLocaleString("en-IN")}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Items */}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#c2185b" }}>
                            Items Ordered ({order.totals.itemCount})
                          </p>
                          <div className="flex flex-col gap-2">
                            {order.items.map(({ product, qty }) => (
                              <div key={product.id} className="flex items-center gap-3 rounded-xl p-3 border"
                                style={{ background: "#fff", borderColor: "#fce4ec" }}>
                                <img src={product.image} alt={product.name}
                                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                                  style={{ background: "#fdf2f8" }} />
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-sm truncate" style={{ color: "#3b0a1f" }}>
                                    {product.name}
                                  </p>
                                  <p className="text-xs" style={{ color: "#9e3a5a" }}>
                                    {product.category} · Qty: {qty}
                                  </p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                  <p className="font-bold text-sm" style={{ color: "#c2185b" }}>
                                    ₹{(product.price * qty).toLocaleString("en-IN")}
                                  </p>
                                  <p className="text-xs" style={{ color: "#9e3a5a" }}>
                                    +GST ₹{Math.round(product.price * qty * 0.18).toLocaleString("en-IN")}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Status update */}
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-bold" style={{ color: "#c2185b" }}>Update Status:</span>
                          {(["pending","processing","shipped","delivered","cancelled"] as OrderStatus[]).map((s) => (
                            <button
                              key={s}
                              onClick={() => handleStatusChange(order.id, s)}
                              className="text-xs px-3 py-1.5 rounded-full font-semibold border capitalize transition-all"
                              style={order.status === s
                                ? { background: statusColors[s].bg, color: statusColors[s].color, borderColor: statusColors[s].color }
                                : { background: "#fff", color: "#ad1457", borderColor: "#fce4ec" }}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ════════ CONTACT TAB ════════ */}
      {tab === "contact" && (
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-lg" style={{ color: "#c2185b" }}>Contact Information</h2>
            <button
              onClick={() => {
                if (!confirm("Reset contact info to defaults?")) return;
                setContact(defaultContactInfo);
                saveContactInfo(defaultContactInfo);
              }}
              className="text-xs px-3 py-2 rounded-lg border"
              style={{ borderColor: "#fce4ec", color: "#e91e8c" }}
            >
              Reset Defaults
            </button>
          </div>

          {contactSaved && (
            <div className="mb-4 px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2"
              style={{ background: "#fce4ec", color: "#c2185b", border: "1px solid #f8bbd0" }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Contact info saved! Changes are live on the Contact page 💕
            </div>
          )}

          <div className="rounded-2xl border shadow-sm p-6" style={{ background: "#fff", borderColor: "#fce4ec" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {([
                { field: "businessName", label: "Business Name", placeholder: "APD Girls Boutique" },
                { field: "email",        label: "Contact Email",  placeholder: "hello@example.com" },
                { field: "phone",        label: "Phone Number",   placeholder: "+91 98765 43210" },
                { field: "supportHours", label: "Support Hours",  placeholder: "Mon–Sat, 10am–7pm" },
              ] as { field: keyof ContactInfo; label: string; placeholder: string }[]).map(({ field, label, placeholder }) => (
                <div key={field}>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: "#c2185b" }}>
                    {label}
                  </label>
                  <input
                    type="text"
                    value={contact[field]}
                    onChange={(e) => setContact({ ...contact, [field]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition"
                    style={{ borderColor: "#fce4ec" }}
                    onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                    onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                  />
                </div>
              ))}

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-1.5" style={{ color: "#c2185b" }}>
                  Address
                </label>
                <textarea
                  value={contact.address}
                  onChange={(e) => setContact({ ...contact, address: e.target.value })}
                  placeholder="V.Po. Balwantpura Chelasi…"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none resize-none transition"
                  style={{ borderColor: "#fce4ec" }}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                />
              </div>
            </div>

            <div className="mt-6 pt-5 border-t flex justify-end" style={{ borderColor: "#fce4ec" }}>
              <button
                onClick={handleSaveContact}
                className="px-7 py-2.5 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
                style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Save Contact Info
              </button>
            </div>
          </div>

          {/* Live preview */}
          <div className="mt-5 rounded-2xl border p-5" style={{ background: "#fdf2f8", borderColor: "#fce4ec" }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-4" style={{ color: "#c2185b" }}>
              Live Preview — Contact Page
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                { label: "Business",  value: contact.businessName },
                { label: "Email",     value: contact.email },
                { label: "Phone",     value: contact.phone },
                { label: "Hours",     value: contact.supportHours },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "#e91e8c", opacity: 0.6 }}>{label}</p>
                  <p className="font-semibold break-all" style={{ color: "#3b0a1f" }}>{value || "—"}</p>
                </div>
              ))}
              <div className="sm:col-span-2">
                <p className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "#e91e8c", opacity: 0.6 }}>Address</p>
                <p className="font-semibold" style={{ color: "#3b0a1f" }}>{contact.address || "—"}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
