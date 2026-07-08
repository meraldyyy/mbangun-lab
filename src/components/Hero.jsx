import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";
import MoleculeOrb from "./MoleculeOrb";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [setHeroRef, heroInView] = useInView(0.18);

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      id="hero"
      ref={(node) => setHeroRef(node)}
      className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-16"
    >
      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40"></div>

      {/* Floating SVG 1 */}
      <div className="absolute top-20 right-16 opacity-20 float-1 hidden lg:block">
        <svg viewBox="0 0 140 140" className="w-36 h-36" fill="none">
          <circle cx="70" cy="35" r="14" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="35" cy="95" r="14" stroke="#2dd4bf" strokeWidth="2" />
          <circle cx="105" cy="95" r="14" stroke="#38bdf8" strokeWidth="2" />
          <line x1="70" y1="49" x2="43" y2="82" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="70" y1="49" x2="97" y2="82" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="49" y1="95" x2="91" y2="95" stroke="#2dd4bf" strokeWidth="1.5" />
          <text x="64" y="40" fill="#7dd3fc" fontSize="11" fontFamily="monospace">H</text>
          <text x="29" y="100" fill="#5eead4" fontSize="11" fontFamily="monospace">O</text>
          <text x="99" y="100" fill="#7dd3fc" fontSize="11" fontFamily="monospace">H</text>
        </svg>
      </div>

      {/* Floating SVG 2 */}
      <div className="absolute bottom-24 left-12 opacity-15 float-2 hidden lg:block">
        <svg viewBox="0 0 100 100" className="w-24 h-24" fill="none">
          <circle cx="50" cy="50" r="20" stroke="#0ea5e9" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="8" fill="#0ea5e9" fillOpacity="0.3" />
          <line x1="50" y1="0" x2="50" y2="30" stroke="#0ea5e9" strokeWidth="1.5" />
          <line x1="50" y1="70" x2="50" y2="100" stroke="#0ea5e9" strokeWidth="1.5" />
          <line x1="0" y1="50" x2="30" y2="50" stroke="#0ea5e9" strokeWidth="1.5" />
          <line x1="70" y1="50" x2="100" y2="50" stroke="#0ea5e9" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Floating SVG 3 */}
      <div className="absolute top-1/2 right-1/4 opacity-10 float-3 hidden xl:block">
        <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
          <polygon
            points="40,5 75,25 75,55 40,75 5,55 5,25"
            stroke="#2dd4bf"
            strokeWidth="1.5"
          />
          <circle cx="40" cy="40" r="8" stroke="#2dd4bf" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          
          {/* LEFT */}
          <div
            className="relative z-20 max-w-3xl"
            style={{
              transform: `translate(${mousePos.x * 0.12}px, ${mousePos.y * 0.12}px)`,
              transition: "transform 0.12s linear",
            }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="pulse-dot w-2 h-2 rounded-full bg-teal-400 inline-block"></span>
              <span className="section-label text-teal-400">
                Distributor Resmi · Bersertifikat
              </span>
            </div>

            <h1 className={`text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-8 break-words animate-soft animate-fade-up ${heroInView ? "animate-visible" : ""}`} style={{ transitionDelay: "0ms" }}>
              Solusi
              <br />
              <span className="gradient-text">Bahan Kimia</span>
              <br />
              <span className="text-slate-300 font-light">
                untuk Lab Anda.
              </span>
            </h1>

            <p className={`text-slate-300 text-lg lg:text-xl leading-9 max-w-2xl animate-soft animate-fade-up ${heroInView ? "animate-visible" : ""}`} style={{ transitionDelay: "0.2s" }}>
              Mbangun Lab hadir sebagai solusi lengkap kebutuhan laboratorium
              dengan produk kimia, peralatan laboratorium, dan instrumen ilmiah
              berkualitas tinggi untuk pendidikan, industri, dan penelitian.
            </p>

          </div>

          {/* RIGHT */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="absolute w-80 h-80 rounded-full bg-sky-500/20 blur-3xl"></div>

            <div
              className="w-[420px] h-[420px] relative z-10"
              style={{
                transform: `translate(${mousePos.x * 0.7}px, ${mousePos.y * 0.7}px)`,
                transition: "transform 0.12s linear",
              }}
            >
              <MoleculeOrb />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 10 480 0 720 20C960 40 1200 55 1440 40V80H0Z"
            fill="#f8fafb"
          />
        </svg>
      </div>
    </section>
  );
}