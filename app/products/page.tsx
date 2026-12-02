"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, Product } from "@/lib/store";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#c2185b" }}>
          Our Collection 🌸
        </h1>
        <p className="text-lg" style={{ color: "#e91e8c" }}>
          {products.length} adorable outfit{products.length !== 1 ? "s" : ""} available
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-24" style={{ color: "#e91e8c" }}>
          <div className="text-6xl mb-4 opacity-40">🎀</div>
          <p className="text-xl font-semibold">No products yet</p>
          <p className="text-sm mt-1 opacity-70">Check back soon or add products in the admin panel.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group rounded-2xl border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200"
              style={{ background: "#fff", borderColor: "#fce4ec" }}
            >
              <div className="aspect-square overflow-hidden" style={{ background: "#fdf2f8" }}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: "#fce4ec", color: "#c2185b" }}
                >
                  {product.category}
                </span>
                <h3 className="font-bold text-lg mt-3 mb-1 leading-tight line-clamp-2" style={{ color: "#3b0a1f" }}>
                  {product.name}
                </h3>
                <p className="text-sm line-clamp-3 mb-4 leading-relaxed" style={{ color: "#9e3a5a" }}>
                  {product.description}
                </p>
                <div
                  className="flex items-center justify-between pt-3 border-t"
                  style={{ borderColor: "#fce4ec" }}
                >
                  <span className="text-xl font-bold" style={{ color: "#c2185b" }}>
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={
                      product.inStock
                        ? { background: "#fce4ec", color: "#c2185b" }
                        : { background: "#ffeef0", color: "#e53935" }
                    }
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
