"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import LoginModal from "./LoginModal";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { totals } = useCart();
  const { user, isLoggedIn, logout } = useAuth();

  return (
    <>
      <nav
        className="sticky top-0 z-40 w-full backdrop-blur border-b shadow-sm"
        style={{ background: "rgba(255,245,247,0.92)", borderColor: "#fce4ec" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: "#c2185b" }}>
            <Logo size={38} />
            <span className="hidden sm:inline">APD Girls Boutique</span>
            <span className="sm:hidden">APD</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={pathname === link.href
                  ? { background: "#fce4ec", color: "#c2185b" }
                  : { color: "#ad1457" }}
                onMouseEnter={(e) => {
                  if (pathname !== link.href)
                    (e.currentTarget as HTMLElement).style.background = "#fce4ec";
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href)
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Cart */}
            <Link href="/cart" className="relative ml-1 p-2 rounded-lg" style={{ color: "#c2185b" }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              {totals.itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                  style={{ background: "#e91e8c" }}
                >
                  {totals.itemCount > 9 ? "9+" : totals.itemCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2 ml-2">
                <span
                  className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full"
                  style={{ background: "#fce4ec", color: "#c2185b" }}
                >
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold"
                    style={{ background: "#e91e8c" }}>
                    {user!.name.charAt(0).toUpperCase()}
                  </span>
                  {user!.name.split(" ")[0]}
                </span>
                <button
                  onClick={logout}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
                  style={{ borderColor: "#fce4ec", color: "#ad1457" }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="ml-2 text-sm font-semibold px-4 py-2 rounded-xl text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <Link href="/cart" className="relative p-2 rounded-lg" style={{ color: "#c2185b" }}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              {totals.itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                  style={{ background: "#e91e8c" }}
                >
                  {totals.itemCount > 9 ? "9+" : totals.itemCount}
                </span>
              )}
            </Link>
            <button
              className="p-2 rounded-lg" style={{ color: "#e91e8c" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden border-t px-4 pb-4 pt-2 flex flex-col gap-1"
            style={{ borderColor: "#fce4ec", background: "#fff5f7" }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium"
                style={pathname === link.href
                  ? { background: "#fce4ec", color: "#c2185b" }
                  : { color: "#ad1457" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t mt-2 pt-3" style={{ borderColor: "#fce4ec" }}>
              {isLoggedIn ? (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold" style={{ color: "#c2185b" }}>
                    👋 Hi, {user!.name.split(" ")[0]}
                  </span>
                  <button
                    onClick={() => { logout(); setMenuOpen(false); }}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border"
                    style={{ borderColor: "#fce4ec", color: "#ad1457" }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setMenuOpen(false); setShowLogin(true); }}
                  className="w-full py-3 rounded-xl text-white font-semibold text-sm"
                  style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
                >
                  Login to your account
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Login modal — triggered from navbar Login button */}
      {showLogin && (
        <LoginModal
          onSuccess={() => setShowLogin(false)}
          onCancel={() => setShowLogin(false)}
        />
      )}
    </>
  );
}
