import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '../components/common/Container';
import ProductSearch from '../components/products/ProductSearch';
import ProductFilters from '../components/products/ProductFilters';
import ProductGrid from '../components/products/ProductGrid';
import { useProducts } from '../hooks/useProducts';

export default function Products() {
  const [searchParams] = useSearchParams();
  const { products, loading, error, total, params, setCategory, setSearch, setSort } = useProducts();

  // Sync URL category param on mount
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
  }, []);

  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: '#06080e' }}>
      <Container>
        {/* Header */}
        <div className="mb-10">
          <span className="inline-block mb-3 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
            Catalogue
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#e8edf5] mb-3">
            Mining Equipment
          </h1>
          <p className="text-[#64748b] text-base max-w-xl">
            Genuine ASIC miners, GPU rigs, and professional mining infrastructure. All products sourced through legitimate channels.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8 p-5 glass-card rounded-2xl">
          <ProductSearch value={params.search} onChange={setSearch} />
          <ProductFilters
            category={params.category}
            sort={params.sort}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />
        </div>

        {/* Result count */}
        {!loading && (
          <div className="mb-6 text-sm text-[#475569] font-mono">
            {total} product{total !== 1 ? 's' : ''} found
            {params.category !== 'All' && ` in ${params.category}`}
          </div>
        )}

        <ProductGrid products={products} loading={loading} error={error} />
      </Container>
    </main>
  );
}
