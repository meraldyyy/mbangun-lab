import { Link } from "react-router-dom";

export default function ProductsCards({
  product,
  cart,
  setCart,
}) {

  function animateToCart(imgElement) {
    const cartButton = document.getElementById("cart-button");
    if (!cartButton || !imgElement) return;

    const imgRect = imgElement.getBoundingClientRect();
    const cartRect = cartButton.getBoundingClientRect();

    const clone = imgElement.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.left = `${imgRect.left}px`;
    clone.style.top = `${imgRect.top}px`;
    clone.style.width = `${imgRect.width}px`;
    clone.style.height = `${imgRect.height}px`;
    clone.style.zIndex = "9999";
    clone.style.pointerEvents = "none";
    clone.style.borderRadius = "16px";
    clone.style.transition =
      "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      clone.style.left = `${cartRect.left}px`;
      clone.style.top = `${cartRect.top}px`;
      clone.style.width = "20px";
      clone.style.height = "20px";
      clone.style.opacity = "0.3";
      clone.style.transform = "scale(0.2)";
    });

    setTimeout(() => {
      clone.remove();

      cartButton.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.2)" },
          { transform: "scale(1)" },
        ],
        {
          duration: 300,
        }
      );
    }, 800);
  }

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const card = e.currentTarget.closest(".product-card");
    const img = card?.querySelector("img");

    animateToCart(img);
    setCart([...cart, product]);
  };

  return (
    // JSX lu yang lama lanjut di sini
   <div
      className="
        product-card
        group
        bg-white
        rounded-2xl
        overflow-hidden
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      {/* Gambar */}
      <Link to={`/products/${product.id}`}>
        <div className="aspect-square bg-slate-50 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="
              w-full
              h-full
              object-cover
              group-hover:scale-105
              transition-transform
              duration-300
            "
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 md:p-4">

        {/* Grade */}
        <span
          className="
            inline-block
            text-[10px]
            md:text-xs
            px-2
            py-1
            rounded-full
            bg-sky-100
            text-sky-600
            mb-2
          "
        >
          {product.grade}
        </span>

        {/* Nama Produk */}
        <Link to={`/products/${product.id}`}>
          <h3
            className="
              font-semibold
              text-slate-800
              text-sm
              md:text-base
              leading-snug
              line-clamp-2
              min-h-[40px]
              hover:text-sky-600
              transition-colors
            "
          >
            {product.name}
          </h3>
        </Link>

        {/* Formula */}
        <p className="text-xs text-slate-400 mt-1">
          {product.formula}
        </p>

        {/* Harga */}
        <p
          className="
            text-sky-600
            font-bold
            text-base
            md:text-lg
            mt-2
          "
        >
          Rp {product.price.toLocaleString("id-ID")}
        </p>

        {/* Ukuran */}
        <p className="text-xs text-slate-500 mt-1">
          Ukuran: {product.size}
        </p>

        {/* Action */}
        <div className="flex items-center justify-between mt-4">

          <Link
            to={`/products/${product.id}`}
            className="
              text-xs
              md:text-sm
              font-medium
              text-sky-500
              hover:text-sky-600
            "
          >
            Detail
          </Link>

          <button
            onClick={addToCart}
            className="
              w-9
              h-9
              rounded-xl
              bg-sky-500
              hover:bg-sky-600
              text-white
              flex
              items-center
              justify-center
              transition-colors
            "
          >
            <i className="fa-solid fa-plus"></i>
          </button>

        </div>
      </div>
    </div>
  );
}