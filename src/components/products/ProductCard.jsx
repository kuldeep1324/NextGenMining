import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Activity, MessageCircle } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import { AVAILABILITY_COLORS, COMPANY_WHATSAPP, WHATSAPP_MESSAGE } from '../../utils/constants';

export default function ProductCard({ product }) {
  const { id, name, slug, category, price, image, hashrate, powerConsumption, availability, tags } = product;
  const badgeClass = AVAILABILITY_COLORS[availability] || 'badge-limited';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-2xl overflow-hidden product-card-hover transition-all duration-300 flex flex-col group"
    >
      {/* Image */}
      <Link to={`/products/${slug}`} className="block overflow-hidden relative" style={{ background: '#0d1422' }}>
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#06080e]/45" />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="tag-chip px-2 py-0.5 rounded text-[10px]">
              {tag}
            </span>
          ))}
        </div>
        <div className="absolute top-3 right-3">
          <span className={`${badgeClass} px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium`}>
            {availability}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-[10px] font-mono text-[#475569] uppercase tracking-widest">{category}</span>
        </div>
        <Link to={`/products/${slug}`} className="group/title">
          <h3 className="font-display font-bold text-lg text-[#d0ddf0] leading-snug mb-3 group-hover/title:text-[#f59e0b] transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Specs row */}
        <div className="flex gap-4 mb-4">
          {hashrate && hashrate !== 'N/A' && (
            <div>
              <div className="spec-label flex items-center gap-1">
                <Activity size={10} /> Hashrate
              </div>
              <div className="spec-value text-sm">{hashrate}</div>
            </div>
          )}
          {powerConsumption && powerConsumption !== 'N/A' && (
            <div>
              <div className="spec-label flex items-center gap-1">
                <Zap size={10} /> Power
              </div>
              <div className="spec-value text-sm">{powerConsumption}</div>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="mb-4 mt-auto">
          <span className="font-display font-bold text-xl text-[#f59e0b]">
            {formatPrice(price)}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/products/${slug}`}
            className="flex-1 btn-secondary text-center py-2.5 rounded-xl text-sm font-display font-semibold tracking-wide"
          >
            View Details
          </Link>
          <a
            href={`https://wa.me/${COMPANY_WHATSAPP.replace(/\D/g, '')}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2.5 rounded-xl flex items-center justify-center text-[#10b981] transition-all duration-150 hover:bg-[#10b981]/10"
            style={{ border: '1px solid rgba(16,185,129,0.2)' }}
            aria-label="Enquire on WhatsApp"
            title="Enquire on WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
