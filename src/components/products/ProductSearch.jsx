import { Search, X } from 'lucide-react';

export default function ProductSearch({ value, onChange }) {
  return (
    <div className="relative">
      <Search
        size={16}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569] pointer-events-none"
      />
      <input
        type="search"
        placeholder="Search miners, algorithms..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0d1422] border border-white/6 rounded-xl pl-10 pr-10 py-3 text-[#d0ddf0] text-sm placeholder-[#334155] focus:outline-none focus:border-[#f59e0b]/40 focus:ring-2 focus:ring-[#f59e0b]/10 transition-all"
      />
      {value && (
        <button
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#e8edf5] transition-colors"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
