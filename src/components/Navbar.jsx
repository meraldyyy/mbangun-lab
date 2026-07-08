import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function Navbar({ cart, setIsCartOpen }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isProductDetail = location.pathname.startsWith("/products/");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
    isScrolled ? "navbar-scrolled" : "navbar-transparent"
  }`;

  const textColorClass = isScrolled
    ? "text-white"
    : isProductDetail
    ? "text-black"
    : "text-white";

  const iconColorClass = isScrolled
    ? "text-white"
    : isProductDetail
    ? "text-black"
    : "text-white";

  const linkColorClass = `${textColorClass} text-sm font-medium hover:text-sky-300 transition-colors`;

  const logoTextClass = `font-bold text-lg tracking-tight ${isScrolled ? "text-white" : isProductDetail ? "text-black" : "text-white"}`;

  const cartButtonClasses = `relative p-2.5 rounded-xl transition-all group ${
    isScrolled
      ? "bg-white/10 hover:bg-white/20 text-white"
      : `bg-white/10 hover:bg-white/20 ${textColorClass}`
  }`;

  const mobileButtonClasses = `md:hidden p-2 rounded-lg transition-colors ${
    isScrolled
      ? "text-white hover:bg-white/10"
      : `${textColorClass} hover:bg-white/10`
  }`;

  return (
    <nav id="navbar" className={navbarClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <img
              src="/images/logo.jpg"
              alt="Mbangun Lab Logo"
              className="h-8 w-auto rounded-lg shadow-sm group-hover:opacity-80 transition-opacity"
            />
            <span className={logoTextClass}>
              Mbangun<span className="text-sky-500">Lab</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="/#hero" className={linkColorClass}>
              Home
            </a>
            <a href="/#produk" className={linkColorClass}>
              Produk
            </a>
            <a href="/#pemesanan" className={linkColorClass}>
              Pemesanan
            </a>
            <a href="/#kontak" className={linkColorClass}>
              Kontak
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="cart-button"
              onClick={() => setIsCartOpen(true)}
              className={cartButtonClasses}
            >
              <i
                className={`fa-solid fa-cart-shopping text-base ${iconColorClass}`}
              ></i>

              <span className="absolute -top-1 -right-1 w-5 h-5 bg-sky-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow">
                {cart.length}
              </span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={mobileButtonClasses}
              id="hamburger"
            >
              <i
                className={`fa-solid ${
                  isMobileMenuOpen ? "fa-xmark" : "fa-bars"
                } text-base ${iconColorClass}`}
              ></i>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`${
            isMobileMenuOpen ? "" : "hidden"
          } md:hidden pb-4 border-t border-white/10 pt-3`}
        >
          <div className="flex flex-col gap-1">
            <a
              href="/#hero"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${linkColorClass} hover:bg-white/10 transition-colors`}
            >
              Home
            </a>
            <a
              href="/#produk"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${linkColorClass} hover:bg-white/10 transition-colors`}
            >
              Produk
            </a>
            <a
              href="/#pemesanan"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${linkColorClass} hover:bg-white/10 transition-colors`}
            >
              Pemesanan
            </a>
            <a
              href="/#kontak"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${linkColorClass} hover:bg-white/10 transition-colors`}
            >
              Kontak
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}