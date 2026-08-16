import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Users, Cpu, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';

const values = [
  { icon: ShieldCheck, title: 'Integrity First', description: 'We sell only genuine, verified hardware. Our reputation is built on customers receiving exactly what they are promised.', color: '#f59e0b' },
  { icon: Users, title: 'Customer Outcomes', description: 'Our success is measured by whether your mining operation is profitable and stable — not just by whether a sale is made.', color: '#10b981' },
  { icon: Cpu, title: 'Technical Depth', description: 'We understand the hardware we sell at a technical level. This means you get accurate advice, not guesswork.', color: '#8b5cf6' },
  { icon: Headphones, title: 'Long-term Relationship', description: 'We are here after the sale. Setup support, configuration guidance, and troubleshooting — because mining is ongoing.', color: '#f59e0b' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function About() {
  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: '#06080e' }}>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden" style={{ background: '#070a11' }}>
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(245,158,11,0.05)' }}
        />
        <Container narrow>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block mb-4 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
              About Us
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-[#e8edf5] mb-6">
              NextGenMining India
            </h1>
            <p className="text-[#64748b] text-lg leading-relaxed max-w-2xl mx-auto">
              We exist to make premium crypto mining hardware genuinely accessible to Indian operators — with honest advice, authentic equipment, and real technical support.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                eyebrow="Our Story"
                title="Built for the Indian Mining Community"
              />
              <div className="space-y-4 text-[#64748b] text-sm leading-relaxed">
                <p>
                  NextGenMining India was founded with a clear purpose: to give Indian crypto miners access to the same quality hardware and professional support that large mining operations enjoy — regardless of whether they are buying one machine or fifty.
                </p>
                <p>
                  The Indian market has historically been underserved when it comes to genuine mining hardware. Counterfeit equipment, opaque pricing, and lack of post-sale support have been common frustrations. We set out to change that.
                </p>
                <p>
                  Today, we supply ASIC miners, GPU rigs, and professional mining infrastructure to individuals and businesses across India. Every machine we sell is genuine, every price is transparent, and every customer receives the same level of technical attention.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(245,158,11,0.12)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=500&fit=crop&auto=format"
                  alt="Mining equipment technology"
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20" style={{ background: '#070a11' }}>
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                label: 'Our Mission',
                color: '#f59e0b',
                text: 'To be the most trusted source of genuine crypto mining hardware in India — providing premium equipment, honest pricing, and expert technical support that empowers every customer to build a profitable mining operation.',
              },
              {
                icon: Eye,
                label: 'Our Vision',
                color: '#f59e0b',
                text: 'A future where any individual or business in India can access professional-grade crypto mining infrastructure with the same confidence and support as the world\'s largest mining farms.',
              },
            ].map(({ icon: Icon, label, color, text }, i) => (
              <motion.div
                key={label}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card rounded-2xl p-8"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${color}10`, border: `1px solid ${color}25` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="font-display font-bold text-[#d0ddf0] text-2xl mb-3">{label}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Values"
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, description, color }, i) => (
              <motion.div
                key={title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card rounded-2xl p-6"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${color}10`, border: `1px solid ${color}20` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <h4 className="font-display font-bold text-[#d0ddf0] mb-2">{title}</h4>
                <p className="text-[#475569] text-xs leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: '#070a11' }}>
        <Container narrow>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#e8edf5] mb-4">
              Ready to Start?
            </h2>
            <p className="text-[#64748b] mb-8">
              Browse our equipment or get in touch with our team for a personalised consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary px-8 py-4 rounded-xl text-white font-display font-bold tracking-wider">
                View Products
              </Link>
              <Link to="/contact" className="btn-secondary px-8 py-4 rounded-xl font-display font-bold tracking-wider">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
