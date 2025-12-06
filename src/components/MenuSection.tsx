// src/components/MenuSection.tsx
import { LucideIcon } from "lucide-react";
import MenuItem from "./MenuItem";
import { menuData } from "../data/menuData";
import { useMemo } from "react";
import { useImagePreload } from "../hooks/useImagePreload";

interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
}

interface MenuSectionProps {
  categories: Category[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export default function MenuSection({ categories, activeCategory, setActiveCategory }: MenuSectionProps) {
  const currentItems = menuData[activeCategory] || [];

  // ----- TUNABLE: how many items to warm immediately -----
  const M = 8; // preload first M items of the active category (visible / near-visible)
  const N = 6; // preload top N items from other categories (to warm near-future scrolls)

  // Build list of image URLs to preload (deduped)
  const toPreload = useMemo(() => {
    const list: string[] = [];

    // 1) first M items of current category
    currentItems.slice(0, M).forEach((it: any) => {
      if (it.image) list.push(it.image);
    });

    // 2) top N items across other categories
    const others: any[] = [];
    Object.keys(menuData).forEach((key) => {
      if (key === activeCategory) return;
      (menuData as any)[key].slice(0, 4).forEach((it: any) => others.push(it));
    });
    // pick up to N from the collected others
    others.slice(0, N).forEach((it) => { if (it.image) list.push(it.image); });

    // dedupe preserving order
    return Array.from(new Set(list));
  }, [activeCategory, JSON.stringify(currentItems.map((i: any) => i.id))]);

  // Use the preload hook (starts fetching & decoding)
  useImagePreload(toPreload);

  return (
    <div id="menu-section" className="py-16 bg-gradient-to-b from-[#E7ECEF] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-black text-[#0D1B2A] mb-4" style={{ textShadow: "3px 3px 0px #F7C444" }}>
            Our Menu
          </h2>
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-12 h-2 bg-[#0D1B2A] rounded-full" />
            <div className="w-3 h-3 bg-[#F7C444] rounded-full" />
            <div className="w-12 h-2 bg-[#0D1B2A] rounded-full" />
          </div>
        </div>

        {/* Category Buttons */}
        <div className="mb-12 overflow-x-auto pb-4">
          <div className="flex justify-center space-x-3 min-w-max px-4">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-full font-black text-lg 
                    transition-all duration-300 border-4 shadow-lg transform hover:scale-105 ${
                      isActive
                        ? "bg-[#F7C444] text-[#0D1B2A] border-[#415A77] scale-105"
                        : "bg-white text-[#0D1B2A] border-[#415A77] hover:bg-[#E7ECEF]"
                    }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={3} />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>

        {/* Empty State */}
        {currentItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl font-bold text-[#415A77]">Coming Soon! 🍽️</p>
          </div>
        )}
      </div>
    </div>
  );
}
