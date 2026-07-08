import { useParams, useNavigate } from "react-router-dom";
import products from "../data/product";
import Navbar from "../components/Navbar";
import CartSidebar from "../components/CartSidebar";
import { Helmet } from "react-helmet-async";

export default function ProductDetail({
  cart,
  setCart,
  isCartOpen,
  setIsCartOpen
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const addToCart = () => {
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  if (!product) {
    return (
      <div className="py-20 text-center">
        Produk tidak ditemukan
      </div>
    );
  }

  return (
    <>

    <Helmet>
      <title>
        {product.name} | {product.brand} | Mbangun Lab
      </title>

      <meta
        name="description"
        content={`Jual ${product.name} ${product.brand} ${product.size} grade ${product.grade}. Tersedia di Mbangun Lab.`}
      />
    </Helmet>

      <Navbar
        cart={cart}
        setIsCartOpen={setIsCartOpen}
      />

      <section className="max-w-7xl mx-auto py-20 px-4">
        <button 
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sky-500 hover:text-sky-600 mb-8 transition-colors"
        >
          <i className="fa-solid fa-chevron-left"></i>
          <span>Kembali ke Beranda</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Foto */}
          <div className="bg-white rounded-3xl p-8 shadow">
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-contain"
            />
          </div>

          {/* Detail */}
          <div>
            <p className="text-sky-500 mb-2">
              {product.brand}
            </p>

            <h1 className="text-4xl font-bold mb-2">
              {product.name}
            </h1>

            <p className="text-slate-500 mb-4">
              {product.formula}
            </p>

            <p className="text-3xl font-bold text-sky-600 mb-6">
              Rp {product.price.toLocaleString("id-ID")}
            </p>

            <div className="space-y-3 mb-8">
              <p><b>CAS :</b> {product.cas}</p>
              <p><b>Grade :</b> {product.grade}</p>
              <p><b>Purity :</b> {product.purity}</p>
              <p><b>Size :</b> {product.size}</p>
            </div>

            <button
              onClick={addToCart}
              className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl"
            >
              Tambah ke Keranjang
            </button>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-3xl p-8 shadow">
          <h2 className="text-2xl font-bold mb-4">
            Deskripsi Produk
          </h2>

          <p className="text-slate-600 leading-relaxed">
            {product.description}
          </p>
        </div>
      </section>

      <CartSidebar
        cart={cart}
        setCart={setCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
    </>
  );
}