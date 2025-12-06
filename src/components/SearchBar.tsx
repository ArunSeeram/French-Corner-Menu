// STRICT SEARCH VERSION – Only related items appear

/*import { useEffect, useRef, useState } from "react";
import { menuData } from "../data/menuData";

export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  isVeg: boolean;
  mustTry?: boolean;
  category?: string;
  image?: string;
};

type Props = {
  query: string;
  setQuery: (q: string) => void;
  onSelect?: (item: MenuItem) => void;
  placeholder?: string;
};

// flatten menuData
function flattenMenu(): MenuItem[] {
  const list: MenuItem[] = [];
  for (const key in menuData) {
    menuData[key].forEach((item: MenuItem) =>
      list.push({ ...item, category: key })
    );
  }
  return list;
}

// simple utility
function clean(text: string) {
  return text.toLowerCase().trim();
}

// strict keyword filters
function strictFilter(items: MenuItem[], query: string): MenuItem[] {
  const q = clean(query);
  if (!q) return [];

  const words = q.split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    const name = clean(item.name);
    const desc = clean(item.description);
    const cat = clean(item.category || "");

    // ITEM MUST MATCH **ALL** words
    return words.every((w) => {
      return (
        name.includes(w) ||
        desc.includes(w) ||
        cat.includes(w)
      );
    });
  });
}

export default function SearchBar({
  query,
  setQuery,
  onSelect,
  placeholder,
}: Props) {
  const [local, setLocal] = useState(query);
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<MenuItem[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const items = useRef(flattenMenu()).current;

  useEffect(() => setLocal(query), [query]);

  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(local);

      if (local.trim()) {
        const filtered = strictFilter(items, local);
        setSuggestions(filtered);
        setOpen(true);
      } else {
        setSuggestions([]);
        setOpen(false);
      }
    }, 150);

    return () => clearTimeout(t);
  }, [local]);

  // click outside to close
  useEffect(() => {
    function outside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", outside);
    return () => document.removeEventListener("click", outside);
  }, []);

  function handleSelect(item: MenuItem) {
    setLocal(item.name);
    setQuery(item.name);
    onSelect?.(item);
    setOpen(false);
  }

  return (
    <div className="relative max-w-3xl mx-auto" ref={wrapperRef}>
      <input
        type="search"
        value={local}
        placeholder={placeholder}
        onChange={(e) => setLocal(e.target.value)}
        onFocus={() => local && setOpen(true)}
        className="w-full rounded-full px-5 py-3 shadow-md border-2 border-[#415A77] bg-[#E7ECEF]
        text-[#0D1B2A] placeholder:text-[#415A77] font-semibold
        focus:outline-none focus:ring-2 focus:ring-[#F7C444]"
      />

      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 mt-2 bg-white shadow-lg rounded-xl max-h-64 overflow-y-auto z-50">
          {suggestions.map((s) => (
            <li
              key={s.id}
              onClick={() => handleSelect(s)}
              className="px-4 py-3 hover:bg-[#E7ECEF] cursor-pointer"
            >
              <div className="font-bold text-[#0D1B2A]">{s.name}</div>
              <div className="text-sm text-[#415A77]">{s.category}</div>
              <div className="text-xs text-[#778DA9] mt-1 truncate">
                {s.description}
              </div>
            </li>
          ))}
        </ul>
      )}

      {open && suggestions.length === 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white p-4 rounded-xl shadow-lg text-[#415A77] text-center">
          No matching items ❌
        </div>
      )}
    </div>
  );
} */
