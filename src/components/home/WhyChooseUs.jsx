import { motion } from 'framer-motion';
import { ShieldCheck, Headphones, TrendingUp, Truck, Lock, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Container from '../common/Container';

const features = [
  {
    icon: ShieldCheck,
    title: 'Genuine Equipment',
    description: 'Every machine we sell is new, authentic, and sourced through legitimate supply channels. No counterfeits, ever.',
    color: '#f59e0b',
  },
  {
    icon: Headphones,
    title: 'Technical Support',
    description: 'Our team has hands-on experience with the hardware we sell. Setup assistance, configuration help, troubleshooting included.',
    color: '#10b981',
  },
  {
    icon: TrendingUp,
    title: 'Performance Focused',
    description: 'We stock only machines that deliver proven real-world performance. Specs you see are specs you get.',
    color: '#8b5cf6',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'Professional freight handling across India with careful packaging to protect your investment during transit.',
    color: '#f59e0b',
  },
  {
    icon: Lock,
    title: 'Transparent Process',
    description: 'Clear pricing, honest communication, and no hidden charges. Know exactly what you are paying for before committing.',
    color: '#ef4444',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Not sure which miner fits your setup? Our experts help you evaluate options based on your power costs and goals.',
    color: '#f59e0b',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24" style={{ background: '#06080e' }}>
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow="Our Difference"
              title="Why NextGenMining India"
              description="The Indian crypto mining market deserves a supplier that takes quality, honesty, and customer outcomes seriously."
            />
            <div
              className="mt-8 p-6 rounded-2xl"
                style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.12)' }}
            >
              <p className="text-[#64748b] text-sm leading-relaxed">
                From individual hobbyists setting up their first ASIC to businesses building industrial mining farms — we provide the same level of expertise and genuine hardware quality to every customer.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, description, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass-card rounded-2xl p-5 group hover:border-white/10 transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${color}10`, border: `1px solid ${color}20` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <h3 className="font-display font-bold text-[#d0ddf0] text-base mb-1">{title}</h3>
                <p className="text-[#475569] text-xs leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
