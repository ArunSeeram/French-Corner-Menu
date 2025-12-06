import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0D1B2A] via-[#1B263B] to-[#0D1B2A] text-[#E7ECEF] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-10">
  <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0" x2="1">
        <stop offset="0" stopColor="#0D1B2A" stopOpacity="0" />
        <stop offset="1" stopColor="#1B263B" stopOpacity="0.02" />
      </linearGradient>

      <pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
        <circle cx="4" cy="4" r="1.3" fill="#E7ECEF" fillOpacity="0.06" />
      </pattern>
    </defs>

    <rect width="100%" height="100%" fill="url(#g1)" />

    <g stroke="#E7ECEF" strokeWidth="1.2" strokeOpacity="0.06" fill="none">
      <path d="M-200 120 C 100 40, 300 40, 600 120 S 1100 200, 1400 120" />
      <path d="M-200 180 C 120 100, 320 100, 620 180 S 1120 260, 1420 180" />
    </g>

   
    <g transform="translate(80,40)" stroke="#E7ECEF" strokeWidth="1.6" strokeOpacity="0.08" fill="none" >
      
      <g transform="translate(0,0)">
        <path d="M18 70 h64 a18 18 0 0 0 0 -36 h-64 v36 z" />
        <path d="M86 58 a10 6 0 0 0 0 -12" />
        <path d="M28 40 q8 -12 20 -12" strokeLinecap="round" />
        <path d="M34 34 q8 -10 20 -10" strokeLinecap="round" />
      </g>

      <g transform="translate(280,10)">
        <circle cx="36" cy="46" r="36" />
        <circle cx="36" cy="46" r="20" strokeOpacity="0.06" />
      </g>

    
      <g transform="translate(520,8)">
        <path d="M10 60 C40 10, 80 10, 110 60" />
        <path d="M60 20 L60 80" strokeOpacity="0.06" />
      </g>

      
      <g transform="translate(760,20)">
        <path d="M8 8 L12 8 M10 6 L10 10" strokeOpacity="0.06" strokeLinecap="round"/>
        <circle cx="24" cy="12" r="1.2" fill="#E7ECEF" fillOpacity="0.06"/>
      </g>
    </g>

    
    <rect width="100%" height="100%" fill="url(#dots)" opacity="0.6" />
  </svg>
</div>



      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="bg-[#E7ECEF] rounded-2xl p-4 inline-block mb-4 border-4 border-[#415A77] shadow-xl">
              <h3 className="text-3xl font-black text-[#0D1B2A]" style={{ textShadow: '2px 2px 0px #F7C444' }}>
                French Corner
              </h3>
            </div>
            <p className="text-[#F7C444] font-bold mb-4">
              Bringing authentic French café culture with delicious comfort food to your neighborhood!
            </p>
            <div className="flex space-x-3">
              {['🥐', '🍕', '🍔', '☕'].map((emoji, index) => (
                <div
                  key={index}
                  className="w-12 h-12 bg-[#E7ECEF] rounded-full flex items-center justify-center text-2xl border-2 border-[#415A77] shadow-lg hover:scale-110 transition-transform"
                  aria-hidden
                >
                  <span className="text-xl">{emoji}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-black mb-6 text-[#F7C444]" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
              Contact Us
            </h4>
            <div className="space-y-4 text-[#E7ECEF]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-6 h-6 text-[#F7C444] flex-shrink-0 mt-1" strokeWidth={3} />
                <span className="font-semibold text-[#E7ECEF]">Opp. GMC Balayogi Stadium, Beside Safe Drive Driving School, Yanam-533464</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6 text-[#F7C444]" strokeWidth={3} />
                <span className="font-semibold text-[#E7ECEF]">+91 9390364649</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-[#F7C444]" strokeWidth={3} />
                <span className="font-semibold text-[#E7ECEF]">FC@frenchcorner.cafe</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-black mb-6 text-[#F7C444]" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
              Opening Hours
            </h4>
            <div className="space-y-3 text-[#E7ECEF]">
              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-[#F7C444] flex-shrink-0 mt-1" strokeWidth={3} />
                <div>
                  <p className="font-black text-[#F7C444]">Monday - Friday</p>
                  <p className="font-semibold">10:00 AM - 10:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-[#F7C444] flex-shrink-0 mt-1" strokeWidth={3} />
                <div>
                  <p className="font-black text-[#F7C444]">Saturday - Sunday</p>
                  <p className="font-semibold">9:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-4 border-[#415A77] pt-8">
          <div className="text-center">
            <p className="font-bold text-[#E7ECEF] flex items-center justify-center space-x-2">
              <span>Made with</span>
              <Heart className="w-5 h-5 fill-[#F7C444] text-[#F7C444] animate-pulse" />
              <span>at French Corner</span>
            </p>
            <p className="text-[#F7C444] text-sm font-semibold mt-2">
              © 2025 French Corner Café. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#E7ECEF] to-transparent opacity-6 pointer-events-none"></div>
    </footer>
  );
}
