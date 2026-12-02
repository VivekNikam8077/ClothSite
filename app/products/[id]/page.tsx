"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProducts, Product } from "@/lib/store";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { add, items } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [flashAdded, setFlashAdded] = useState(false);

  useEffect(() => {
    const all = getProducts();
    const found = all.find((p) => p.id === id);
    if (!found) { router.push("/products"); return; }
    setProduct(found);
    setRelated(all.filter((p) => p.id !== id).slice(0, 2));
  }, [id, router]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 rounded-full animate-spin"
          style={{ borderColor: "#fce4ec", borderTopColor: "#e91e8c" }} />
      </div>
    );
  }

  const inCart = items.some((i) => i.product.id === product.id);

  function handleAddToCart() {
    add(product!);
    setFlashAdded(true);
    setTimeout(() => setFlashAdded(false), 1800);
  }

  function handleBuyNow() {
    add(product!);
    router.push("/cart");
  }

  // Price breakdown
  const gst = Math.round(product.price * 0.18);
  const totalPrice = product.price + gst;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

      {/* Back */}
      <Link href="/products" className="inline-flex items-center gap-1 text-sm mb-8 font-medium"
        style={{ color: "#e91e8c" }}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">

        {/* Image */}
        <div className="rounded-2xl overflow-hidden border aspect-square"
          style={{ background: "#fdf2f8", borderColor: "#fce4ec" }}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 w-fit"
            style={{ background: "#fce4ec", color: "#c2185b" }}>
            {product.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight" style={{ color: "#3b0a1f" }}>
            {product.name}
          </h1>
          <p className="text-base leading-relaxed mb-5" style={{ color: "#9e3a5a" }}>
            {product.description}
          </p>

          {/* Price card */}
          <div className="rounded-xl p-4 mb-6 border" style={{ background: "#fdf2f8", borderColor: "#fce4ec" }}>
            <div className="flex justify-between text-sm mb-1" style={{ color: "#9e3a5a" }}>
              <span>Base price</span>
              <span>₹{product.price.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm mb-2" style={{ color: "#9e3a5a" }}>
              <span>GST (18%)</span>
              <span>+ ₹{gst.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm mb-2" style={{ color: "#2e7d32" }}>
              <span>Delivery</span>
              <span className="font-semibold">FREE 🚚</span>
            </div>
            <div className="border-t pt-2 mt-1 flex justify-between font-bold text-lg"
              style={{ borderColor: "#fce4ec", color: "#c2185b" }}>
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-xs mt-1" style={{ color: "#ad1457", opacity: 0.6 }}>
              Inclusive of all taxes
            </p>
          </div>

          {/* Stock badge */}
          <div className="mb-5">
            <span className="text-sm px-3 py-1 rounded-full font-medium"
              style={product.inStock
                ? { background: "#fce4ec", color: "#c2185b" }
                : { background: "#ffeef0", color: "#e53935" }}>
              {product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-base border-2 transition-all"
              style={
                !product.inStock
                  ? { borderColor: "#eee", color: "#bdbdbd", cursor: "not-allowed" }
                  : flashAdded
                  ? { borderColor: "#c2185b", background: "#fce4ec", color: "#c2185b" }
                  : { borderColor: "#e91e8c", background: "#fff", color: "#e91e8c" }
              }
            >
              {flashAdded ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Added!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                  </svg>
                  {inCart ? "Add More" : "Add to Cart"}
                </>
              )}
            </button>

            {/* Buy Now */}
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-base text-white shadow-md transition-opacity hover:opacity-90"
              style={
                !product.inStock
                  ? { background: "#ddd", cursor: "not-allowed" }
                  : { background: "linear-gradient(135deg, #f06292, #c2185b)" }
              }
            >
              Buy Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-6 pt-5 border-t grid grid-cols-3 gap-3 text-center"
            style={{ borderColor: "#fce4ec" }}>
            {[
              { icon: "🚚", label: "Free Delivery" },
              { icon: "🎁", label: "Gift Wrap" },
              { icon: "↩️", label: "Easy Returns" },
            ].map((b) => (
              <div key={b.label} className="text-xs" style={{ color: "#ad1457" }}>
                <span className="text-xl block mb-1">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#c2185b" }}>
            You might also love 🌸
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`}
                className="group flex gap-4 rounded-2xl border p-4 hover:shadow-md transition-shadow"
                style={{ background: "#fff", borderColor: "#fce4ec" }}>
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0"
                  style={{ background: "#fdf2f8" }}>
                  <img src={p.image} alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <p className="font-semibold line-clamp-2 mb-1" style={{ color: "#3b0a1f" }}>{p.name}</p>
                  <p className="font-bold" style={{ color: "#c2185b" }}>₹{p.price.toLocaleString("en-IN")}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#9e3a5a" }}>+ 18% GST</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
