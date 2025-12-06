import { MapPin, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#0D1B2A] to-[#1B263B] shadow-lg border-b-4 border-[#415A77]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo + Title */}
          <div className="flex items-center space-x-4">
            <img
              src="/images/logo.png"
              alt="French Corner Logo"
              className="w-16 h-16 shadow-lg border-3 border-[#F7C444] rounded-full"
            />

            <div>
              <h1
                className="text-2xl sm:text-3xl font-black text-white tracking-tight"
                style={{ textShadow: '3px 3px 0px #415A77' }}
              >
                French Corner
              </h1>
              <p className="text-[#F7C444] text-xs font-bold">Café & Bistro</p>
            </div>
          </div>

          {/* RIGHT: compact & responsive (mobile shows stacked small items) */}
          <div className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-6 text-white">
            <div
  className="flex items-center space-x-2 cursor-pointer"
  onClick={() =>
    window.open("https://maps.app.goo.gl/wjoZwupMgeJuFPxE7", "_blank")
  }
>
  <MapPin className="w-5 h-5 text-[#F7C444]" strokeWidth={3} />
  <span className="font-bold text-sm">Yanam</span>
</div>


            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-[#F7C444]" strokeWidth={3} />
              <a href="tel:+919090364649" className="font-bold text-sm">9390 36 46 49</a>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}
