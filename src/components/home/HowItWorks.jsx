import { motion } from 'framer-motion';
import { ShoppingBag, MessageSquare, Settings, TrendingUp } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Container from '../common/Container';

const steps = [
  {
    step: '01',
    icon: ShoppingBag,
    title: 'Choose Equipment',
    description: 'Browse our catalogue. Filter by algorithm, hashrate, and budget. Not sure? Contact us for a recommendation.',
  },
  {
    step: '02',
    icon: MessageSquare,
    title: 'Get Guidance',
    description: 'Our experts review your power costs, goals, and infrastructure to confirm the right hardware for your setup.',
  },
  {
    step: '03',
    icon: Settings,
    title: 'Setup Assistance',
    description: 'Receive your miner. We guide you through network configuration, pool setup, and initial tuning remotely.',
  },
  {
    step: '04',
    icon: TrendingUp,
    title: 'Start Mining',
    description: 'Your miner goes live. Monitor your hashrate, rewards, and efficiency — and reach us whenever you need support.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24" style={{ background: '#06080e' }}>
      <Container>
        <SectionHeading
          eyebrow="The Process"
          title="How It Works"
          description="From choosing your first miner to running a stable operation — we are with you at every step."
          center
        />
        <div className="relative">
          {/* Connector line */}
          <div
            className="absolute top-12 left-0 right-0 h-px hidden lg:block"
            style={{ background: 'rgba(245,158,11,0.15)' }}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ step, icon: Icon, title, description }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-card rounded-2xl p-6 relative group hover:border-[#f59e0b]/20 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}
                  >
                    <Icon size={20} className="text-[#f59e0b]" />
                  </div>
                  <span className="font-mono text-3xl font-bold text-[#f59e0b]/15 group-hover:text-[#f59e0b]/25 transition-colors">
                    {step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[#d0ddf0] text-lg mb-2">{title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
