export default function ProductSpecifications({ specifications }) {
  if (!specifications || !Object.keys(specifications).length) return null;

  const formatKey = (key) =>
    key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (s) => s.toUpperCase());

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-white/5">
        <h3 className="font-display font-bold text-[#d0ddf0] text-lg">Specifications</h3>
      </div>
      <div className="divide-y divide-white/4">
        {Object.entries(specifications).map(([key, value]) => (
          <div key={key} className="flex justify-between gap-4 px-6 py-3.5">
            <span className="spec-label text-xs">{formatKey(key)}</span>
            <span className="text-[#94a3b8] text-sm text-right font-medium">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
