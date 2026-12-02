"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, Product } from "@/lib/store";
import Logo from "@/components/Logo";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const featured = products.slice(0, 3);
  const heroCards = products.slice(0, 2);

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #f06292 0%, #e91e8c 50%, #c2185b 100%)" }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: "#fff", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: "#fff", transform: "translate(-30%, 30%)" }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center gap-3 mb-5 justify-center md:justify-start">
              <Logo size={52} />
              <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full tracking-wide uppercase">
                ✨ New Arrivals
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-3">
              APD Girls Boutique
            </h1>
            <p className="text-pink-200 text-lg font-medium mb-4">It&apos;s a Baby 👑</p>
            <p className="text-pink-100 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
              Handpicked outfits for your little princess — from playful frocks to festive ethnic wear.
              Soft fabrics, adorable styles, and sizes made for tiny royals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-xl shadow-lg"
                style={{ background: "#fff", color: "#c2185b" }}
              >
                Shop Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Hero product preview cards — always shows latest 2 from admin */}
          {heroCards.length > 0 && (
            <div className="flex-shrink-0 hidden md:grid grid-cols-2 gap-3">
              {heroCards.map((p) => (
                <div key={p.id} className="bg-white/15 backdrop-blur rounded-2xl p-3 w-40 shadow-lg">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-28 object-cover rounded-xl mb-2"
                  />
                  <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                  <p className="text-xs text-pink-200">₹{p.price.toLocaleString("en-IN")}</p>
                </div>
              ))}
              <div className="bg-white/15 backdrop-blur rounded-2xl p-3 w-40 shadow-lg col-span-2 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/30 flex items-center justify-center text-lg flex-shrink-0">
                  🚚
                </div>
                <div>
                  <p className="text-xs text-white font-semibold">Free Delivery</p>
                  <p className="text-xs text-pink-200">On all orders</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Features strip ── */}
      <section className="border-b" style={{ background: "#fdf2f8", borderColor: "#fce4ec" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🚚", title: "Free Shipping", desc: "On every order" },
            { icon: "🎁", title: "Gift Wrapping", desc: "Available on request" },
            { icon: "↩️", title: "Easy Returns", desc: "7-day return policy" },
            { icon: "💕", title: "Made with Love", desc: "Curated for little ones" },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-1">
              <span className="text-3xl">{f.icon}</span>
              <p className="font-semibold text-sm" style={{ color: "#c2185b" }}>{f.title}</p>
              <p className="text-xs" style={{ color: "#ad1457", opacity: 0.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured products — live from admin ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#c2185b" }}>
              Featured Outfits
            </h2>
            <p className="mt-1 text-sm" style={{ color: "#e91e8c" }}>
              Handpicked just for your little one 🌸
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold flex items-center gap-1 hover:underline"
            style={{ color: "#e91e8c" }}
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="text-center py-16" style={{ color: "#e91e8c", opacity: 0.5 }}>
            <div className="text-5xl mb-3">🎀</div>
            <p>Products will appear here once added from the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                style={{ background: "#fff", borderColor: "#fce4ec" }}
              >
                <div className="aspect-square overflow-hidden" style={{ background: "#fdf2f8" }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ background: "#fce4ec", color: "#c2185b" }}
                  >
                    {product.category}
                  </span>
                  <h3 className="font-semibold mt-2 mb-1 line-clamp-2" style={{ color: "#3b0a1f" }}>
                    {product.name}
                  </h3>
                  <p className="text-sm line-clamp-2 mb-3" style={{ color: "#9e3a5a" }}>
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{ color: "#c2185b" }}>
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={product.inStock
                        ? { background: "#fce4ec", color: "#c2185b" }
                        : { background: "#ffeef0", color: "#e53935" }}
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── CTA Banner ── */}
      <section className="text-white" style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center">
          <div className="text-5xl mb-4">👑</div>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">APD Girls Boutique</h2>
          <p className="text-pink-100 mb-2 text-lg font-medium">It&apos;s a Baby ✨</p>
          <p className="text-pink-200 mb-8">Browse our full collection of girls&apos; boutique clothing.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-semibold px-8 py-3 rounded-xl shadow-lg"
            style={{ background: "#fff", color: "#c2185b" }}
          >
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
