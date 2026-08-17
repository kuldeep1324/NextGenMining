import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: 'easeOut' } }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-bg grid-overlay"
      aria-label="Hero section"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 mb-6 tag-chip px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] animate-pulse" />
            India&apos;s Premier Mining Hardware Source
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.1}
            variants={fadeUp}
            className="font-display font-bold leading-tight"
          >
            <span className="text-[#e8edf5] text-5xl sm:text-6xl lg:text-7xl block">
              Power Your
            </span>
            <span className="text-[#f59e0b] text-5xl sm:text-6xl lg:text-7xl block">
              Mining Future
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={0.2}
            variants={fadeUp}
            className="mt-6 text-[#64748b] text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Premium ASIC miners, GPU rigs, and professional mining equipment delivered across India. Genuine hardware. Expert support. No compromises.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={0.3}
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Link
              to="/products"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-display font-bold tracking-wider text-base"
            >
              Explore Equipment
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="btn-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-bold tracking-wider text-base"
            >
              Get a Quote
            </Link>
          </motion.div>

          {/* Mini trust row */}
          <motion.div
            initial="hidden"
            animate="show"
            custom={0.4}
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start"
          >
            {[
              { label: 'Genuine Hardware', dot: '#10b981' },
              { label: 'Pan-India Delivery', dot: '#f59e0b' },
              { label: 'Expert Support', dot: '#f7f3ec' },
            ].map(({ label, dot }) => (
              <span key={label} className="flex items-center gap-2 text-sm text-[#64748b]">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: dot }} />
                {label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex-1 relative"
        >
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(245,158,11,0.15)' }}
          >
            <img
              src="/HeroSection1.jpg"
              alt="High-performance ASIC mining hardware"
              className="w-full h-[320px] sm:h-[420px] object-cover"
              loading="eager"
            />
          </div>

          {/* Floating spec cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-4 -left-4 rounded-xl px-4 py-3 hidden sm:block"
          >
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#334155] text-xs font-mono"
      >
        <span>scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
