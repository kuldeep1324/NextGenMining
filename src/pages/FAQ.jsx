import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search } from 'lucide-react';
import Container from '../components/common/Container';
import { faqs } from '../data/faqs';

const CATEGORIES = ['All', ...new Set(faqs.map((f) => f.category))];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item rounded-xl overflow-hidden transition-colors ${open ? 'open' : ''}`}>
      <button
        className="w-full flex items-start justify-between gap-4 px-5 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]/40 focus-visible:ring-inset"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-[#d0ddf0] text-sm sm:text-base leading-snug">
          {item.question}
        </span>
        <span
          className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{ background: open ? 'rgba(245,158,11,0.12)' : 'rgba(255,255,255,0.04)' }}
        >
          {open
            ? <Minus size={13} className="text-[#f59e0b]" />
            : <Plus size={13} className="text-[#64748b]" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-[#64748b] text-sm leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    let result = faqs;
    if (activeCategory !== 'All') result = result.filter((f) => f.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: '#06080e' }}>
      <Container narrow>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-block mb-3 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
            Help Centre
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#e8edf5] mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#64748b] text-base max-w-xl mx-auto">
            Answers about mining hardware, setup, shipping, and support. Can&apos;t find what you need? Contact us directly.
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569] pointer-events-none" />
          <input
            type="search"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0d1422] border border-white/6 rounded-xl pl-10 pr-4 py-3.5 text-[#d0ddf0] text-sm placeholder-[#334155] focus:outline-none focus:border-[#f59e0b]/40 focus:ring-2 focus:ring-[#f59e0b]/10 transition-all"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-display font-semibold tracking-wide transition-all ${
                activeCategory === cat
                  ? 'bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30'
                  : 'text-[#64748b] border border-white/6 hover:text-[#94a3b8] bg-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQs */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[#475569] font-display font-semibold">No results found for &quot;{search}&quot;</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((faq) => (
              <FAQItem key={faq.id} item={faq} />
            ))}
          </div>
        )}

        {/* Still need help */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 glass-card rounded-2xl text-center"
        >
          <h3 className="font-display font-bold text-xl text-[#d0ddf0] mb-2">Still have questions?</h3>
          <p className="text-[#475569] text-sm mb-6">Our team is happy to help with anything not covered above.</p>
          <a
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-display font-bold tracking-wide"
          >
            Contact Us
          </a>
        </motion.div>
      </Container>
    </main>
  );
}
