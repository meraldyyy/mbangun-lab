import { useState } from "react";

export default function CartSidebar({
  cart,
  setCart,
  isCartOpen,
  setIsCartOpen,
}) {
  const [showQR, setShowQR] = useState(null);

  const subtotal = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const handleStockInquiry = () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong");
      return;
    }

    const items = cart
      .map((item, index) => `${index + 1}. ${item.name}`)
      .join("\n");

    const message = `Halo Mbangun Lab,

Saya ingin menanyakan ketersediaan stok untuk produk berikut:

${items}

Apakah produk tersebut ready stock?

Terima kasih.`;

    window.open(
      `https://wa.me/6282175495541?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleOrder = (isPaid = false) => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong");
      return;
    }

    const items = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Formula: ${item.formula}
Harga: Rp ${item.price.toLocaleString("id-ID")}`
      )
      .join("\n\n");

    const message = isPaid
      ? `Halo Mbangun Lab,

Saya sudah melakukan pembayaran via QRIS.

Detail pesanan saya:

${items}

Total Pembayaran:
Rp ${subtotal.toLocaleString("id-ID")}

Mohon dicek pembayarannya.
Terima kasih.`
      : `Halo Mbangun Lab,

Saya ingin memesan produk berikut:

${items}

Total Estimasi:
Rp ${subtotal.toLocaleString("id-ID")}

Terima kasih.`;

    window.open(
      `https://wa.me/6282175495541?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <aside>
      {/* Overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 backdrop-blur-sm transition-opacity ${
          isCartOpen
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isCartOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b bg-gradient-to-r from-sky-500 to-teal-500">
          <div className="flex items-center gap-2 text-white">
            <i className="fa-solid fa-cart-shopping"></i>

            <h3 className="font-semibold text-lg">
              Keranjang Belanja
            </h3>

            <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
              {cart.length} item
            </span>
          </div>

          <button onClick={() => setIsCartOpen(false)}>
            <i className="fa-solid fa-xmark text-xl text-white"></i>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <i className="fa-solid fa-flask text-2xl text-slate-300"></i>
              </div>

              <p className="text-slate-500 font-medium">
                Keranjang masih kosong
              </p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <h4 className="font-semibold">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {item.formula}
                  </p>

                  <p className="font-bold text-sky-600 mt-2">
                    Rp {item.price.toLocaleString("id-ID")}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setCart(cart.filter((_, i) => i !== index))
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t px-6 py-5 bg-slate-50">
          <div className="flex justify-between mb-4">
            <span className="text-slate-600 font-medium">
              Estimasi Total
            </span>

            <span className="font-bold text-xl">
              Rp {subtotal.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            onClick={() => setShowQR(true)}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3.5 rounded-xl"
          >
            Checkout
          </button>

          <button
            onClick={() => setCart([])}
            className="w-full text-center text-slate-400 hover:text-red-500 text-sm mt-3"
          >
            Kosongkan Keranjang
          </button>
        </div>
      </div>

      {/* Popup Pilih Aksi */}
      {showQR === true && (
        <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">
                Pilih Aksi
              </h3>

              <button onClick={() => setShowQR(null)}>
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>

            <button
              onClick={() => {
                handleStockInquiry();
                setShowQR(null);
              }}
              className="w-full py-4 rounded-xl border hover:bg-slate-50 mb-3 font-medium"
            >
              <i className="fa-brands fa-whatsapp text-green-500 mr-2"></i>
              Tanya Stok via WhatsApp
            </button>

            <button
              onClick={() => setShowQR("qris")}
              className="w-full py-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-medium"
            >
              <i className="fa-solid fa-qrcode mr-2"></i>
              Checkout via QRIS
            </button>
          </div>
        </div>
      )}

      {/* Popup QRIS */}
      {showQR === "qris" && (
        <div className="fixed inset-0 z-[1000] bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl text-center">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold">
                Scan QRIS
              </h3>

              <button onClick={() => setShowQR(null)}>
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>

            <img
              src="/images/qris.jpeg"
              alt="QRIS"
              className="w-full rounded-2xl border"
            />

            <button
              onClick={() => handleOrder(true)}
              className="w-full mt-5 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold"
            >
              Saya Sudah Bayar
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}