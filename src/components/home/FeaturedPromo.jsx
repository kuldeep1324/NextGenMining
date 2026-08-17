import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Zap, Gauge } from 'lucide-react';
import Container from '../common/Container';

export default function FeaturedPromo() {
  return (
    <section className="py-24" style={{ background: '#070a11' }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(245,158,11,0.15)' }}
        >
          {/* BG */}
          <div
            className="absolute inset-0"
            style={{ background: '#0d1422' }}
          />
          <div className="absolute inset-0 grid-overlay opacity-40" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center p-8 sm:p-12 lg:p-16">
            {/* Text */}
            <div>
              <span className="inline-block mb-4 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
                Top of the Line
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#e8edf5] leading-tight mb-4">
                Antminer S21 Pro
                <span className="block text-[#f59e0b] text-3xl sm:text-4xl mt-1">
                  Industry&apos;s Best Hashrate
                </span>
              </h2>
              <p className="text-[#64748b] text-base leading-relaxed mb-8 max-w-md">
                Bitmain&apos;s flagship SHA-256 ASIC delivers 234 TH/s with industry-leading efficiency. The machine of choice for serious Bitcoin mining operations in 2025.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Activity, label: 'Hashrate', value: '234 TH/s' },
                  { icon: Zap, label: 'Power', value: '3531W' },
                  { icon: Gauge, label: 'Efficiency', value: '15.1 J/TH' },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <Icon size={14} className="text-[#f59e0b] mb-1" />
                    <div className="spec-label">{label}</div>
                    <div className="spec-value">{value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products/antminer-s21-pro"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-display font-bold tracking-wider"
                >
                  View Details <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold tracking-wider"
                >
                  Get a Quote
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <img
                  src="/antminerS21Pro1.jpg"
                  alt="Antminer S21 Pro Bitcoin ASIC miner"
                  className="w-full h-72 lg:h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-3 -right-3 glass-card rounded-xl px-5 py-3"
              >
                <div className="spec-label">Algorithm</div>
                <div className="font-display font-bold text-[#e8edf5]">SHA-256 · Bitcoin</div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
