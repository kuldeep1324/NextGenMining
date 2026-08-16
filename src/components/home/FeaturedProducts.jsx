import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../products/ProductCard';
import SectionHeading from '../common/SectionHeading';
import LoadingSpinner from '../common/LoadingSpinner';
import Container from '../common/Container';
import { getFeaturedProducts } from '../../services/api';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24" style={{ background: '#06080e' }}>
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <SectionHeading
            eyebrow="Our Catalogue"
            title="Featured Equipment"
            description="Handpicked top-performing mining machines for maximum ROI."
            className="mb-0"
          />
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[#f59e0b] font-display font-semibold text-sm hover:text-[#fbbf24] transition-colors shrink-0"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner className="py-24" size="lg" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
