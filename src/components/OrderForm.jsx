import { useInView } from "../hooks/useInView";

export default function OrderForm({ cart }) {
  const [setOrderRef, orderInView] = useInView(0.18);
  const handleSubmit = (e) => {
  e.preventDefault();

  const name = document.getElementById("f-name").value;
  const email = document.getElementById("f-email").value;
  const phone = document.getElementById("f-phone").value;
  const company = document.getElementById("f-company").value;
  const notes = document.getElementById("f-notes").value;

  const productList = cart.length
    ? cart
        .map(
          (item, index) =>
            `${index + 1}. ${item.name} - Rp ${item.price.toLocaleString("id-ID")}`
        )
        .join("\n")
    : "Tidak ada produk di keranjang";

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  const message = `Halo Mbangun Lab,

Saya ingin melakukan pemesanan.


Nama: ${name}
Email: ${email}
Telepon: ${phone}
Perusahaan: ${company || "-"}

PRODUK
${productList}

Total Estimasi:
Rp ${subtotal.toLocaleString("id-ID")}

Mohon informasi:
- Ketersediaan stok
- Estimasi pengiriman
- Metode pembayaran

Catatan:
${notes || "-"}

Terima kasih.`;

  const adminNumber = "6282175495541"; // GANTI NOMOR WA LU

  window.open(
    `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

  return (
    <section id="pemesanan" ref={(node) => setOrderRef(node)} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

          <div className="lg:sticky lg:top-24 w-full self-start">
            <div className="w-full">
              <span className="section-label text-sky-500 block mb-3">
                Pemesanan
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-5">
                Buat Pesanan atau
                <br />
                Permintaan Penawaran
              </h2>

              <p className="text-slate-500 leading-relaxed mb-8">
                Isi formulir di samping untuk memesan produk atau meminta quotation.
                Tim kami akan menghubungi Anda dalam 1×24 jam kerja.
              </p>

              <div className="space-y-4 w-full">

                <div className="w-full flex items-start gap-4 p-5 rounded-2xl bg-sky-100 border border-sky-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-sky-500 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-bolt text-white text-lg"></i>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-700">
                      Respons Cepat
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      Diproses dalam 1×24 jam kerja
                    </p>
                  </div>
                </div>

                <div className="w-full flex items-start gap-4 p-5 rounded-2xl bg-teal-100 border border-teal-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-teal-500 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-file-circle-check text-white text-lg"></i>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-700">
                      Dokumen Lengkap
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      COA, MSDS, dan invoice resmi tersedia
                    </p>
                  </div>
                </div>

                <div className="w-full flex items-start gap-4 p-5 rounded-2xl bg-slate-100 border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-truck-fast text-white text-lg"></i>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-700">
                      Pengiriman Aman
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      Kemasan standar sesuai regulasi B3
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="w-full">
            <div className={`bg-slate-50 rounded-2xl border border-slate-200 p-8 animate-soft animate-scale-fade ${orderInView ? "animate-visible" : ""}`}>
              <form id="order-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap <span className="text-red-500">*</span></label>
                    <input type="text" id="f-name" required placeholder="Budi Santoso"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                    <input type="email" id="f-email" required placeholder="budi@email.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 text-sm transition-all" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nomor Telepon <span className="text-red-500">*</span></label>
                    <input type="tel" id="f-phone" required placeholder="+62 812 xxxx xxxx"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Perusahaan <span className="text-slate-400 font-normal">(opsional)</span></label>
                    <input type="text" id="f-company" placeholder="PT. Lab Indonesia"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 text-sm transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Produk Yang Dipilih
                  </label>

                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    {cart.length === 0 ? (
                      <p className="text-slate-400 text-sm">
                        Belum ada produk dipilih
                      </p>
                    ) : (
                      <>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {cart.map((item, index) => (
                            <div
                              key={index}
                              className="border border-slate-200 rounded-xl p-4 flex justify-between items-center bg-slate-50"
                            >
                              <div>
                                <h4 className="font-semibold text-slate-800">
                                  {item.name}
                                </h4>

                                <p className="text-sm text-slate-500">
                                  {item.formula}
                                </p>
                              </div>

                              <span className="font-bold text-sky-600">
                                Rp {item.price.toLocaleString("id-ID")}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-slate-200 mt-4 pt-4 flex justify-between items-center">
                          <span className="text-slate-600 font-medium">
                            Total Pesanan
                          </span>

                          <span className="text-xl font-bold text-sky-600">
                            Rp {cart
                              .reduce(
                                (total, item) =>
                                  total + Number(item.price || 0),
                                0
                              )
                              .toLocaleString("id-ID")}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Catatan Tambahan</label>
                  <textarea id="f-notes" rows="4" placeholder="Spesifikasi khusus, jadwal pengiriman, atau pertanyaan lain..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 text-sm transition-all resize-none"></textarea>
                </div>

                <button type="submit"
                  className="w-full bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-sky-500/20 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  <i className="fa-solid fa-paper-plane text-sm"></i>
                  Kirim Pesanan
                </button>
              </form>

              <div id="order-success" className="hidden text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-check text-2xl text-teal-600"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Pesanan Terkirim!</h3>
                <p className="text-slate-500 text-sm">Tim kami akan menghubungi Anda dalam 1×24 jam kerja.</p>
                <button onClick={() => {}} className="mt-6 text-sky-500 hover:text-sky-600 text-sm font-medium underline underline-offset-2">Buat pesanan baru</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

