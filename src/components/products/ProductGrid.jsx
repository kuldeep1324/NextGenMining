import { motion } from 'framer-motion';
import { PackageX } from 'lucide-react';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';

export default function ProductGrid({ products, loading, error }) {
  if (loading) return <LoadingSpinner className="py-32" size="lg" />;

  if (error) {
    return (
      <div className="py-32 text-center">
        <p className="text-[#ef4444] font-display font-semibold">{error}</p>
      </div>
    );
  }

  if (!products.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-32 text-center"
      >
        <PackageX size={48} className="text-[#1e2d45] mx-auto mb-4" />
        <h3 className="font-display font-bold text-[#475569] text-xl mb-2">No products found</h3>
        <p className="text-[#334155] text-sm">Try adjusting your filters or search terms.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
