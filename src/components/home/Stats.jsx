import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Container from '../common/Container';

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 500, suffix: '+', label: 'Miners Deployed', sub: 'Across India' },
  { value: 200, suffix: '+', label: 'Happy Customers', sub: 'And growing' },
  { value: 15, suffix: '+', label: 'Hardware Models', sub: 'In our catalogue' },
  { value: 24, suffix: '/7', label: 'Support Available', sub: 'Always reachable' },
];

export default function Stats() {
  return (
    <section
      className="py-20"
      style={{
        background: '#070a11',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/5">
          {stats.map(({ value, suffix, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center lg:px-8"
            >
                <div className="font-display font-bold text-4xl sm:text-5xl text-[#f59e0b] mb-1">
                <CountUp target={value} suffix={suffix} />
              </div>
              <div className="font-display font-semibold text-[#c0cfe0] text-sm mb-0.5">{label}</div>
              <div className="text-[#475569] text-xs font-mono">{sub}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
