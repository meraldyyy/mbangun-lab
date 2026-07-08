export default function Partners() {
  const brands = [
    "images/partners/brand1.png",
    "images/partners/brand2.png",
    "images/partners/brand3.png",
    "images/partners/brand4.png",
    "images/partners/brand5.png",
    "images/partners/brand6.png",
    "images/partners/brand7.png",
    "images/partners/brand9.png",
    "images/partners/brand10.png",
    "images/partners/brand11.png",
    "images/partners/brand12.png",
    "images/partners/brand13.jpg",
    "images/partners/brand14.png",
    "images/partners/brand15.jpg",
    "images/partners/brand16.jpg",
    "images/partners/brand17.png",
    "images/partners/brand18.webp",
  ];

  return (
    <section className="bg-white py-6 overflow-hidden border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-xs uppercase tracking-widest text-slate-400 mb-5">
          Supported By :
        </p>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee gap-12 w-max">
            {[...brands, ...brands].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="Brand Partner"
                className="h-20 md:h-24 object-contain transition"
              />
            ))}
          </div>
        </div>
      </div>
    </section> 
  );
}