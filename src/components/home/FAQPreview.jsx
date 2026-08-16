import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Container from '../common/Container';
import { faqs } from '../../data/faqs';

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item rounded-xl overflow-hidden ${open ? 'open' : ''}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]/40 focus-visible:ring-inset"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-[#d0ddf0] text-sm sm:text-base leading-snug">
          {item.question}
        </span>
        <span className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[#f59e0b]" style={{ background: 'rgba(245,158,11,0.08)' }}>
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-[#64748b] text-sm leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPreview() {
  const preview = faqs.slice(0, 6);
  return (
    <section className="py-24" style={{ background: '#06080e' }}>
      <Container narrow>
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked"
          description="Answers to the questions we hear most from miners across India."
          center
        />
        <div className="flex flex-col gap-2 mb-10">
          {preview.map((faq) => (
            <FAQItem key={faq.id} item={faq} />
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 btn-secondary px-6 py-3 rounded-xl font-display font-semibold tracking-wide"
          >
            View All FAQs <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
