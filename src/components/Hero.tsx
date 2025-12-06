import { ChevronDown, Pizza, Drumstick, Coffee } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [videoEnded, setVideoEnded] = useState(false);

  const scrollToMenu = () => {
    document.getElementById("menu-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#0D1B2A] overflow-hidden">
      {/* Subtle decorative icons in background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-8 transform rotate-12">
          <Pizza className="w-28 h-28 text-white" strokeWidth={1} />
        </div>
        <div className="absolute bottom-16 right-8 transform -rotate-12">
          <Drumstick className="w-36 h-36 text-white" strokeWidth={1} />
        </div>
        <div className="absolute top-1/2 left-1/3 transform -rotate-6">
          <Coffee className="w-20 h-20 text-white" strokeWidth={1} />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center">
          {/* --- CENTER LOGO AREA (VIDEO → LOGO SWITCH) --- */}
          <div className="flex justify-center mb-8">
            {!videoEnded ? (
              <video
                src="/logov.mp4"
                autoPlay
                muted
                playsInline
                onEnded={() => setVideoEnded(true)}
                className="w-48 md:w-60 lg:w-72 h-auto rounded-3xl shadow-2xl border-4 border-[#F7C444] transition-all duration-700"
                aria-label="French Corner intro animation"
              />
            ) : (
              <img
                src="/images/logo2.jpg"
                alt="French Corner Logo"
                className="w-48 md:w-60 lg:w-72 h-auto object-contain drop-shadow-2xl border-4 border-[#F7C444] rounded-3xl transition-opacity duration-700"

              />
            )}
          </div>

          {/* Main Title */}
          

          {/* Subtitle */}
          <h2
            className="text-xl md:text-2xl lg:text-3xl font-black text-[#E7ECEF] mb-4"
            style={{ textShadow: "2px 2px 0px rgba(0,0,0,0.35)" }}
          >
            Delicious Snacks, Pizzas, Burgers & Mocktails
          </h2>

          {/* Tagline */}
          <p className="text-base md:text-lg text-[#F7C444] font-bold mb-8 max-w-2xl mx-auto">
           YOU’R EVERY DAY CRAVING SPOT....🥐
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button
              onClick={scrollToMenu}
              className="group bg-[#F7C444] hover:bg-[#FFE083] text-[#0D1B2A] font-black text-lg md:text-xl px-8 md:px-10 py-3 md:py-4 rounded-full shadow-2xl border-4 border-[#E7ECEF] transform hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              style={{ textShadow: "2px 2px 0px rgba(255,255,255,0.4)" }}
              aria-label="View Menu"
            >
              <span>View Menu</span>
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" strokeWidth={6} />
            </button>
          </div>
        </div>
      </div>

      {/* subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-b from-transparent to-[#E7ECEF]" />
    </section>
  );
}
