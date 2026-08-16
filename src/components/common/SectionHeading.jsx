import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${center ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <span className="inline-block mb-3 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#e8edf5] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[#64748b] text-base sm:text-lg leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
