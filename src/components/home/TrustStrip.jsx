import { motion } from 'framer-motion';
import { ShieldCheck, Package, Headphones, Zap } from 'lucide-react';

const items = [
  { icon: ShieldCheck, label: 'Genuine Equipment', sub: '100% authentic hardware' },
  { icon: Package, label: 'Pan-India Delivery', sub: 'Trusted freight partners' },
  { icon: Headphones, label: 'Technical Support', sub: 'Expert mining guidance' },
  { icon: Zap, label: 'Fast Assistance', sub: 'Prompt response guaranteed' },
];

export default function TrustStrip() {
  return (
    <section
      className="py-6"
      style={{ background: '#0a0f1a', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {items.map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-3 px-6 py-4 group"
              style={{ borderRight: i < items.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}>
                <Icon size={16} className="text-[#f59e0b]" />
              </div>
              <div>
                <div className="font-display font-semibold text-[#c0cfe0] text-sm">{label}</div>
                <div className="text-[#475569] text-xs">{sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
