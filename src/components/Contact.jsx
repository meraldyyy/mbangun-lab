import { useInView } from "../hooks/useInView";

export default function Contact() {
  const [setContactRef, contactInView] = useInView(0.18);
  return (
    <section id="kontak" ref={(node) => setContactRef(node)} className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* KIRI */}
      <div className="text-center lg:text-left">
        <span className="section-label text-sky-500 block mb-3">
          Kontak Kami
        </span>

        <h2 className="text-4xl font-bold text-slate-800 mb-6">
          Hubungi MbangunLab
        </h2>

        <p className="text-slate-500 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
          Setiap Hari, 08.00 – 17.00 WIB.
          Kami siap membantu kebutuhan bahan kimia,
          konsultasi produk, dan permintaan quotation.
        </p>
      </div>

      {/* KANAN */}
      <div className={`space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto animate-soft animate-split-right ${contactInView ? "animate-visible" : ""}`}>

        {/* Email */}
        <div className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
            <i className="fa-solid fa-envelope text-sky-500"></i>
          </div>

          <div>
            <p className="text-xs text-slate-400">Email</p>
            <p className="font-semibold text-slate-700">
              mbangunlab@gmail.com
            </p>
          </div>
        </div>

        {/* Telepon */}
        <div className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center">
            <i className="fa-solid fa-phone text-teal-500"></i>
          </div>

          <div>
            <p className="text-xs text-slate-400">Telepon</p>
            <p className="font-semibold text-slate-700">
              +62 21 1234-5678
            </p>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
            <i className="fa-brands fa-whatsapp text-green-500"></i>
          </div>

          <div><a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
            <p className="text-xs text-slate-400">WhatsApp</p>
            <p className="font-semibold text-slate-700">
              +62 812-3456-7890
            </p>
          </a></div>
        </div>

        {/* Alamat */}
        <div className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
            <i className="fa-solid fa-location-dot text-slate-500"></i>
          </div>

          <div>
            <p className="text-xs text-slate-400">Alamat</p>
            <p className="font-semibold text-slate-700">
              Sawangan, Depok, Jawa Barat
            </p>
          </div>
        </div>

      </div>

    </div>

  </div>
</section>
  );
}