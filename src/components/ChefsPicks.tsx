import { ChefHat, Star } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from "framer-motion";

const featuredItems = [
  {
    id: 1,
    name: "Mixed Veg Pizza",
    description: "Classic Italian pizza with fresh mozzarella & basil",
    price: "₹219",
    isVeg: true,
    category: "Pizza",
    image: "https://images.pexels.com/photos/6151203/pexels-photo-6151203.jpeg"
  },
  {
    id: 2,
    name: "French Crispy Burger",
    description: "Gourmet chicken patty with caramelized onions",
    price: "₹99",
    isVeg: false,
    category: "Burger",
    image:"https://images.pexels.com/photos/17398013/pexels-photo-17398013.jpeg"
  },
  {
    id: 3,
    name: "Black Current",
    description: "Fruity mocktail with rich black currant flavour",
    price: "₹149",
    isVeg: true,
    category: "Mocktail",
    image: "data:image/jpeg;base64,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"
  },
  {
    id: 4,
    name: "Crispy Chicken Wings",
    description: "Spicy wings with honey mustard glaze",
    price: "₹149",
    isVeg: false,
    category: "Chicken",
    image:"https://images.pexels.com/photos/15029888/pexels-photo-15029888.jpeg"
  },
  {
    id: 5,
    name: "Double Chocolate Waffle",
    description: "Chocolate waffle topped with extra chocolate sauce",
    price: "₹139",
    isVeg: true,
    category: "Waffles",
    image:"https://images.pexels.com/photos/2819088/pexels-photo-2819088.jpeg"
  },
];

const AUTO_DELAY = 5000;


export default function ChefsPicks() {
  const [index, setIndex] = useState(0);
  const controls = useAnimation();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const slideWidth = useRef(0);

  // Get pixel width once mounted & on resize
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        slideWidth.current = containerRef.current.offsetWidth;
      }
    };

    update(); // initial
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Auto advance
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % featuredItems.length);
    }, AUTO_DELAY);

    return () => clearInterval(id);
  }, []);

  // Animate using pixel transform
  useEffect(() => {
    if (!slideWidth.current) return; // guard for very first render

    const targetX = -index * slideWidth.current;
    controls.start({
      x: targetX,
      transition: { duration: 0.45, ease: [0.25, 0.8, 0.5, 1] },
    });
  }, [index, controls]);

  return (
    <div className="py-16 bg-gradient-to-r from-yellow-50 via-red-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-[#0D1B2A] text-white px-8 py-4 rounded-full shadow-xl border-4 border-[#F7C444]">
            <ChefHat className="w-8 h-8" strokeWidth={3} />
            <h2
              className="text-3xl md:text-4xl font-black"
              style={{ textShadow: "2px 2px 0px rgba(0,0,0,0.3)" }}
            >
              Chef&apos;s Picks
            </h2>
            <ChefHat className="w-8 h-8" strokeWidth={3} />
          </div>
        </div>

        {/* CAROUSEL */}
        <div
          className="relative max-w-5xl mx-auto overflow-hidden"
          ref={containerRef}
        >
          <motion.div
            className="flex"
            animate={controls}
            style={{
              willChange: "transform",
              transform: "translateZ(0)", // GPU acceleration
            }}
          >
            {featuredItems.map((item) => (
              <div
                key={item.id}
                style={{ width: slideWidth.current || "100%" }} // fallback for first render
                className="flex-shrink-0 px-4"
              >
                {/* CARD */}
                <div className="bg-[#E7ECEF] rounded-3xl p-8 shadow-2xl border-8 border-[#415A77] relative overflow-hidden">
                  {/* Must Try Badge */}
                  <div className="absolute top-4 right-4 bg-[#F7C444] text-[#0D1B2A] px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg border-4 border-[#415A77]">
                    <Star className="w-5 h-5 fill-[#0D1B2A]" strokeWidth={3} />
                    <span className="font-black text-sm">Must Try!</span>
                  </div>

                  {/* Veg / Non-Veg Tag */}
                  <div className="absolute top-4 left-4">
                    <div
                      className={`px-4 py-2 rounded-full font-bold text-sm border-4 ${
                        item.isVeg
                          ? "bg-green-600 text-white border-green-800"
                          : "bg-[#1B263B] text-white border-[#0D1B2A]"
                      }`}
                    >
                      {item.isVeg ? "🌱 Veg" : "🍖 Non-Veg"}
                    </div>
                  </div>

                  <div className="pt-16 pb-4 text-center">
                    {/* Image */}
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-[#415A77] overflow-hidden shadow-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Category */}
                    <span className="inline-block bg-[#F7C444] text-[#0D1B2A] px-4 py-1 rounded-full text-sm font-black mb-3 border-2 border-[#415A77]">
                      {item.category}
                    </span>

                    {/* Name */}
                    <h3
                      className="text-3xl font-black text-[#0D1B2A]"
                      style={{ textShadow: "2px 2px 0px #F7C444" }}
                    >
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="text-[#415A77] font-semibold mb-6 text-lg">
                      {item.description}
                    </p>

                    {/* Price */}
                    <div
                      className="text-4xl font-black text-[#0D1B2A]"
                      style={{ textShadow: "2px 2px 0px #F7C444" }}
                    >
                      {item.price}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* DOTS */}
        <div className="flex justify-center mt-8 space-x-3">
          {featuredItems.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-4 h-4 rounded-full border-4 transition-all duration-300 ${
                i === index
                  ? "bg-[#0D1B2A] border-[#F7C444] w-12"
                  : "bg-white border-[#0D1B2A]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}