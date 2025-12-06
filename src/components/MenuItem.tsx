// src/components/MenuItem.tsx
import { Star } from 'lucide-react';

interface MatchRange { start: number; end: number }
type MatchMap = { [field: string]: MatchRange[] };

interface MenuItemProps {
  item: {
    id: number;
    name: string;
    description: string;
    price: string;
    isVeg: boolean;
    mustTry?: boolean;
    image?: string;
    category?: string;
  };
  matches?: MatchMap; // optional matches from Fuse for highlight
}

// helper: render highlighted text using indices
function renderHighlighted(text: string, ranges?: MatchRange[]) {
  if (!ranges || ranges.length === 0) return <>{text}</>;
  // merge & sort ranges
  const merged = ranges
    .slice()
    .sort((a, b) => a.start - b.start)
    .reduce<MatchRange[]>((acc, cur) => {
      if (!acc.length) return [cur];
      const last = acc[acc.length - 1];
      if (cur.start <= last.end + 1) {
        // merge
        last.end = Math.max(last.end, cur.end);
      } else acc.push({ ...cur });
      return acc;
    }, []);

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  for (const r of merged) {
    if (cursor < r.start) parts.push(text.slice(cursor, r.start));
    parts.push(<span key={cursor + "-" + r.start} className="bg-[#F7C444] text-[#0D1B2A] font-bold px-0.5 rounded">{text.slice(r.start, r.end + 1)}</span>);
    cursor = r.end + 1;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}

export default function MenuItem({ item, matches }: MenuItemProps) {
  const nameRanges = matches?.name || [];
  const descRanges = matches?.description || [];

  return (
    <div className="bg-[#E7ECEF] rounded-3xl p-6 shadow-xl border-4 border-[#415A77] transform hover:scale-105 transition-all duration-300 relative overflow-hidden group">
      {item.mustTry && (
        <div className="absolute top-0 right-0 bg-[#F7C444] text-[#0D1B2A] px-4 py-2 rounded-bl-2xl flex items-center space-x-2 shadow-lg border-l-4 border-b-4 border-[#415A77]">
          <Star className="w-4 h-4 fill-[#0D1B2A]" strokeWidth={3} />
          <span className="font-black text-xs">Must Try!</span>
        </div>
      )}

      <div className="absolute top-4 left-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-4 ${
          item.isVeg ? 'bg-green-600 text-white border-green-800' : 'bg-[#1B263B] text-white border-[#0D1B2A]'
        }`}>
          {item.isVeg ? '🌱' : '🍖'}
        </div>
      </div>

      <div className="pt-20 pb-4 text-center">
        <div className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-[#E7ECEF] via-[#F3F6F8] to-[#E7ECEF] rounded-full flex items-center justify-center border-4 border-[#415A77] shadow-lg overflow-hidden">
          <img src={item.image || "https://via.placeholder.com/300x300?text=Food"} alt={item.name} className="w-full h-full object-cover rounded-full" />
        </div>

        <h3 className="text-2xl font-black text-[#0D1B2A] mb-2 leading-tight">
          {renderHighlighted(item.name, nameRanges)}
        </h3>

        <p className="text-[#415A77] font-semibold mb-4 text-sm line-clamp-3">
          {renderHighlighted(item.description, descRanges)}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-3xl font-black text-[#0D1B2A]">{item.price}</div>
          <div className="bg-[#F7C444] text-[#0D1B2A] px-4 py-2 rounded-full font-black text-sm border-3 border-[#415A77] shadow-md">
            View
          </div>
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-[#F7C444] rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
    </div>
  );
}
