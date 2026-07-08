export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid sm:grid-cols-3 gap-8 mb-10">
      {/* Brand */}
      <div>
        <div className="flex items-center gap-2.5 mb-4">
          <img src="/images/logo.jpg" alt="Mbangun Lab Logo" className="h-8 w-auto rounded-lg" />
          <span className="font-bold text-lg text-white">Mbangun<span className="text-sky-400">Lab</span></span>
        </div>
        <p className="text-sm leading-relaxed text-slate-500">Solusi bahan kimia berkualitas untuk laboratorium, industri, dan riset di Indonesia.</p>
        <div className="flex gap-3 mt-4">
          <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
            <i className="fa-brands fa-instagram text-sm"></i>
          </a>
          <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
            <i className="fa-brands fa-facebook text-sm"></i>
          </a>
          <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-green-500 flex items-center justify-center transition-colors">
            <i className="fa-brands fa-whatsapp text-sm"></i>
          </a>
        </div>
      </div>

      {/* Links */}
      <div>
        <h4 className="text-white font-semibold text-sm mb-4">Navigasi</h4>
        <ul className="space-y-2.5 text-sm">
          <li><a href="#produk" className="hover:text-sky-400 transition-colors">Katalog Produk</a></li>
          <li><a href="#pemesanan" className="hover:text-sky-400 transition-colors">Buat Pesanan</a></li>
          <li><a href="#kontak" className="hover:text-sky-400 transition-colors">Kontak Kami</a></li>
        </ul>
      </div>

      {/* Info */}
      <div>
        <h4 className="text-white font-semibold text-sm mb-4">Informasi</h4>
        <ul className="space-y-2.5 text-sm">
          <li className="flex items-center gap-2"><i className="fa-solid fa-shield-halved text-sky-500 w-4"></i> Produk Bersertifikat ISO</li>
          <li className="flex items-center gap-2"><i className="fa-solid fa-file-lines text-teal-500 w-4"></i> COA & MSDS Tersedia</li>
          <li className="flex items-center gap-2"><i className="fa-solid fa-truck text-sky-500 w-4"></i> Pengiriman ke Seluruh RI</li>
          <li className="flex items-center gap-2"><i className="fa-solid fa-headset text-teal-500 w-4"></i> Support 08.00 – 17.00 WIB</li>
        </ul>
      </div>
    </div>

    <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-slate-600">© 2026 MbangunLab. Semua hak dilindungi undang-undang.| Web Design : mavost.id</p>
      <p className="text-xs text-slate-700 font-mono">Distributor Bahan Kimia ·  Depok, Jawa Barat, Indonesia</p>
    </div>
  </div>
</footer>
  );
}
