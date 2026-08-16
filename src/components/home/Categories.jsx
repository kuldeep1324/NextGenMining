import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cpu, Monitor, Wrench, Wind, Zap, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Container from '../common/Container';
import { categories } from '../../data/categories';

const ICON_MAP = { Cpu, Monitor, Wrench, Wind, Zap };

export default function Categories() {
  return (
    <section className="py-24" style={{ background: '#070a11' }}>
      <Container>
        <SectionHeading
          eyebrow="Browse by Type"
          title="Equipment Categories"
          description="Find the right mining hardware for your operation."
          center
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => {
            const Icon = ICON_MAP[cat.icon] || Cpu;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl glass-card hover:border-[#f59e0b]/25 hover:bg-[#0d1422]/80 transition-all duration-300"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${cat.color}12`,
                      border: `1px solid ${cat.color}25`,
                    }}
                  >
                    <Icon size={24} style={{ color: cat.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-[#c0cfe0] group-hover:text-[#e8edf5] transition-colors leading-tight mb-1">
                    {cat.name}
                  </h3>
                  <span className="text-[#475569] text-xs font-mono">{cat.count} products</span>
                  <ArrowUpRight
                    size={14}
                    className="mt-3 text-[#334155] group-hover:text-[#f59e0b] transition-colors"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
