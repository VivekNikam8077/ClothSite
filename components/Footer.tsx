import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "#fce4ec", background: "#fdf2f8" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-2 font-semibold" style={{ color: "#c2185b" }}>
          <Logo size={34} />
          APD Girls Boutique
        </div>

        <p className="text-sm" style={{ color: "#e91e8c" }}>
          © {new Date().getFullYear()} APD Girls Boutique. Made with 💕
        </p>

        <div className="flex gap-4 text-sm font-medium">
          <a href="/products" className="hover:underline transition-colors" style={{ color: "#ad1457" }}>
            Products
          </a>
          <a href="/contact" className="hover:underline transition-colors" style={{ color: "#ad1457" }}>
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
