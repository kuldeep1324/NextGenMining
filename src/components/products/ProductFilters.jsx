import { CATEGORIES, SORT_OPTIONS } from '../../utils/constants';

export default function ProductFilters({ category, sort, onCategoryChange, onSortChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      {/* Category pills */}
      <div className="flex flex-wrap gap-2 flex-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-2 rounded-full text-xs font-display font-semibold tracking-wide transition-all duration-150 ${
              category === cat
                ? 'bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30'
                : 'text-[#64748b] border border-white/6 hover:text-[#94a3b8] hover:border-white/12 bg-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="shrink-0">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-[#0d1422] border border-white/6 rounded-xl px-4 py-2.5 text-[#94a3b8] text-xs font-display focus:outline-none focus:border-[#f59e0b]/40 focus:ring-2 focus:ring-[#f59e0b]/10 transition-all cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
