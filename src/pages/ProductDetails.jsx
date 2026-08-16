import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Activity, Zap, Gauge, Tag, MessageCircle, CheckCircle2 } from 'lucide-react';
import Container from '../components/common/Container';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductSpecifications from '../components/products/ProductSpecifications';
import ProductCard from '../components/products/ProductCard';
import { getProductById, getProducts } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import { AVAILABILITY_COLORS, COMPANY_WHATSAPP } from '../utils/constants';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProductById(id)
      .then((p) => {
        setProduct(p);
        setSelectedImage(0);
        return getProducts({ category: p.category });
      })
      .then((res) => {
        setRelated(res.data.filter((p) => p.slug !== id).slice(0, 3));
      })
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner className="min-h-screen" size="lg" />;

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-[#ef4444] font-display font-semibold text-xl">{error || 'Product not found'}</p>
        <Link to="/products" className="btn-secondary px-6 py-3 rounded-xl font-display font-semibold">
          Back to Products
        </Link>
      </div>
    );
  }

  const badgeClass = AVAILABILITY_COLORS[product.availability] || 'badge-limited';
  const whatsappMsg = encodeURIComponent(`Hi, I am interested in ${product.name}. Can you provide more details?`);

  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: '#06080e' }}>
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm text-[#475569]">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:text-[#94a3b8] transition-colors font-display">
            <ArrowLeft size={14} /> Back
          </button>
          <span>/</span>
          <Link to="/products" className="hover:text-[#94a3b8] transition-colors">Products</Link>
          <span>/</span>
          <span className="text-[#64748b] truncate max-w-[200px]">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl overflow-hidden mb-3"
              style={{ background: '#0d1422', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <img
                src={product.images?.[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-72 sm:h-96 object-cover"
                loading="eager"
              />
            </motion.div>
            {product.images?.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden transition-all ${
                      i === selectedImage ? 'ring-2 ring-[#f59e0b]' : 'opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="text-xs font-mono text-[#475569] uppercase tracking-widest">{product.category}</span>
              <span className={`${badgeClass} px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium`}>
                {product.availability}
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#e8edf5] leading-tight mb-4">
              {product.name}
            </h1>

            {/* Key specs */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {product.hashrate && product.hashrate !== 'N/A' && (
                <div className="glass-card rounded-xl p-3">
                  <div className="spec-label flex items-center gap-1 mb-1"><Activity size={10} /> Hashrate</div>
                  <div className="spec-value">{product.hashrate}</div>
                </div>
              )}
              {product.powerConsumption && product.powerConsumption !== 'N/A' && (
                <div className="glass-card rounded-xl p-3">
                  <div className="spec-label flex items-center gap-1 mb-1"><Zap size={10} /> Power</div>
                  <div className="spec-value">{product.powerConsumption}</div>
                </div>
              )}
              {product.algorithm && product.algorithm !== 'N/A' && (
                <div className="glass-card rounded-xl p-3">
                  <div className="spec-label flex items-center gap-1 mb-1"><Tag size={10} /> Algorithm</div>
                  <div className="spec-value text-xs">{product.algorithm}</div>
                </div>
              )}
              {product.efficiency && product.efficiency !== 'N/A' && (
                <div className="glass-card rounded-xl p-3">
                  <div className="spec-label flex items-center gap-1 mb-1"><Gauge size={10} /> Efficiency</div>
                  <div className="spec-value">{product.efficiency}</div>
                </div>
              )}
            </div>

            <p className="text-[#64748b] text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            {product.features?.length > 0 && (
              <ul className="flex flex-col gap-2 mb-6">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                    <CheckCircle2 size={14} className="text-[#f59e0b] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Price */}
            <div className="mb-6 p-4 glass-card rounded-xl flex items-center justify-between gap-4">
              <div>
                <div className="spec-label mb-1">Price</div>
                <div className="font-display font-bold text-2xl text-[#f59e0b]">
                  {formatPrice(product.price)}
                </div>
              </div>
              <div className="text-right">
                <div className="spec-label mb-1">Status</div>
                <span className={`${badgeClass} px-3 py-1.5 rounded-lg text-xs font-mono font-medium`}>
                  {product.availability}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="flex-1 btn-primary text-center py-4 rounded-xl text-white font-display font-bold tracking-wider"
              >
                Enquire Now
              </Link>
              <a
                href={`https://wa.me/${COMPANY_WHATSAPP.replace(/\D/g, '')}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-display font-bold tracking-wide transition-all hover:bg-[#10b981]/10 text-[#10b981]"
                style={{ border: '1px solid rgba(16,185,129,0.3)' }}
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mb-16">
          <ProductSpecifications specifications={product.specifications} />
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-2xl text-[#d0ddf0] mb-6">Related Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </main>
  );
}
