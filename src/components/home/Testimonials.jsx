import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Container from '../common/Container';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-24" style={{ background: '#070a11' }}>
      <Container>
        <SectionHeading
          eyebrow="Customer Stories"
          title="Trusted by Miners Across India"
          description="Real feedback from real customers running real operations."
          center
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="testimonial-card glass-card rounded-2xl p-6 relative"
            >
              <div className="flex mb-4 gap-0.5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    size={13}
                    className={si < t.rating ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-[#1e2d45]'}
                  />
                ))}
              </div>
              <p className="text-[#64748b] text-sm leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                  style={{ background: '#f59e0b' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-display font-semibold text-[#c0cfe0] text-sm">{t.name}</div>
                  <div className="text-[#475569] text-xs">{t.role} · {t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
