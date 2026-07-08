export default function FloatingWhatsApp() {
  const phone = "6282175495541";

  const message = `Halo Mbangun Lab, saya ingin bertanya mengenai produk Anda.`;

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-5
        right-5
        z-[999]
        w-16
        h-16
        rounded-full
        bg-green-500
        hover:bg-green-600
        shadow-xl
        flex
        items-center
        justify-center
        text-white
        text-3xl
        transition-all
        duration-300
        hover:scale-110
      "
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
}