import { useState, useEffect } from "react";
import products from "../data/product";
import ProductsCards from "../components/ProductsCards";
import Navbar from "../components/Navbar";
import CartSidebar from "../components/CartSidebar";
import { Helmet } from "react-helmet-async";


export default function Products({ cart, setCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 12;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  // FILTER PRODUK
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  // TOTAL PAGE
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  // DATA PAGE SAAT INI
  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // Pagination helper: returns array of page numbers and '...' strings
  const getPagination = (total, current) => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const pages = [];
    pages.push(1);

    if (current > 4) {
      pages.push("left-ellipsis");
    }

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (current < total - 3) {
      pages.push("right-ellipsis");
    }

    pages.push(total);
    return pages;
  };

  return (
    <>
    <Helmet>
      <title>Semua Produk | Mbangun Lab</title>
      <meta
        name="description"
        content="Katalog produk Mbangun Lab — bahan kimia, reagen, media kultur, dan kebutuhan laboratorium."
      />
    </Helmet>
    
      {/* isi JSX lu */}
        <Navbar
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        />
        

{/* Hero */} <section className="relative py-32 hero-gradient overflow-hidden"> <div className="absolute inset-0 grid-overlay opacity-40"></div>

```
    <div className="relative max-w-7xl mx-auto px-4">
      <p className="text-teal-400 mb-3">
        Katalog Produk
      </p>

      <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
        Semua Produk
      </h1>

      <p className="text-slate-300 max-w-2xl">
        Temukan berbagai bahan kimia, media kultur,
        reagen laboratorium, dan kebutuhan penelitian
        dengan kualitas terpercaya.
      </p>
    </div>
  </section>

  {/* Search & Filter */}
  <section className="-mt-10 relative z-10">
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col md:flex-row gap-4">

        <input
          type="text"
          placeholder="Cari nama produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 rounded-xl border border-slate-200"
        >
          <option value="all">Semua Kategori</option>
          <option value="reagen">Reagen</option>
          <option value="pelarut">Pelarut</option>
          <option value="garam">Garam</option>
          <option value="media">Media</option>
        </select>

      </div>
    </div>
  </section>

  {/* Product Grid */}
  <section className="max-w-7xl mx-auto py-16 px-4">
    <p className="text-slate-500 mb-6">
      Menampilkan {filteredProducts.length} produk, Harap tanya ketersediaan produk sebelum checkout!
    </p>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {currentProducts.map((product) => (
        <ProductsCards
          key={product.id}
          product={product}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
    {totalPages > 1 && (
      <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className={`px-4 py-2 rounded-xl ${
            currentPage === 1
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white border hover:bg-slate-50"
          }`}
        >
          Prev
        </button>

        {getPagination(totalPages, currentPage).map((p, idx) =>
          typeof p === "string" ? (
            <span key={p + idx} className="px-3 text-slate-400">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`w-10 h-10 rounded-xl ${
                currentPage === p
                  ? "bg-sky-500 text-white"
                  : "bg-white border hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className={`px-4 py-2 rounded-xl ${
            currentPage === totalPages
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white border hover:bg-slate-50"
          }`}
        >
          Next
        </button>
      </div>
    )}


    <CartSidebar
  cart={cart}
  setCart={setCart}
  isCartOpen={isCartOpen}
  setIsCartOpen={setIsCartOpen}
/>

  </section>
</>

);
}
