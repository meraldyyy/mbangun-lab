import products from "../data/product";
import ProductsCards from "./ProductsCards";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "../hooks/useInView";

export default function ProductSection({
  cart, setCart
}){
  const [setProductsRef, productsInView] = useInView(0.12);

  const [category, setCategory] = useState("all");
  const categories = [
  "all",
  "reagen",
  "pelarut",
  "garam",
  "media"
];
  const filteredProducts =
    category === "all"
      ? products
      : products.filter(
          (product) => product.category === category
        );

        // Batasi produk di homepage (maks 8)
const featuredProducts = filteredProducts.slice(0, 8);

  return (
   <section id="produk" className="py-12 md:py-20">
      <div ref={(node) => setProductsRef(node)} className="max-w-7xl mx-auto px-3 md:px-4">

        <h2 className={`text-3xl md:text-4xl font-bold text-center mb-8 md:mb-10 animate-soft animate-fade-up-sm ${productsInView ? "animate-visible" : ""}`} style={{ transitionDelay: "0ms" }}>
          Produk Unggulan Kami
        </h2>

        <div className="flex gap-3 justify-center mb-10 flex-wrap">
        {categories.map((cat) => (
            <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-full transition ${
                category === cat
                ? "bg-sky-500 text-white"
                : "bg-white border border-slate-300 text-slate-600"
            }`}
            >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
        ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`animate-soft animate-fade-up-sm ${productsInView ? "animate-visible" : ""}`}
              style={{ transitionDelay: `${0.12 * index + 0.1}s` }}
            >
              <ProductsCards
                product={product}
                cart={cart}
                setCart={setCart}
              />
            </div>
          ))}

        </div>

       <div className="flex justify-center mt-10">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold transition"
        >
          Lihat Semua Produk
          <i className="fa-solid fa-arrow-right"></i>
        </Link>
      </div>

      </div>
    </section>
  );
}