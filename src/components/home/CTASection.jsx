import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Container from '../common/Container';
import { COMPANY_WHATSAPP, WHATSAPP_MESSAGE } from '../../utils/constants';

export default function CTASection() {
  return (
    <section className="py-24" style={{ background: '#070a11' }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 sm:p-16 text-center overflow-hidden"
          style={{ background: '#0d1422', border: '1px solid rgba(245,158,11,0.12)' }}
        >
          <div className="absolute inset-0 grid-overlay opacity-20" />
          <div className="relative z-10">
            <span className="inline-block mb-4 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
              Ready to Begin?
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#e8edf5] leading-tight mb-4">
              Start Your Mining
              <span className="block text-[#f59e0b]">Operation Today</span>
            </h2>
            <p className="text-[#64748b] text-lg max-w-xl mx-auto mb-10">
              Browse our catalogue, enquire about pricing, or speak with our team to find the right mining hardware for your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-display font-bold tracking-wider text-base"
              >
                Explore Products <ArrowRight size={18} />
              </Link>
              <a
                href={`https://wa.me/${COMPANY_WHATSAPP.replace(/\D/g, '')}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-bold tracking-wider text-base"
                style={{ borderColor: 'rgba(16,185,129,0.4)', color: '#10b981' }}
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
