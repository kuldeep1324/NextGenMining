import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4" style={{ background: '#06080e' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="font-display font-bold text-[120px] sm:text-[180px] leading-none text-[#f59e0b] mb-0 opacity-20">
          404
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#e8edf5] mb-3 -mt-4">
          Page Not Found
        </h1>
        <p className="text-[#64748b] text-base mb-10 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-display font-bold tracking-wider">
            <ArrowLeft size={16} /> Go Home
          </Link>
          <Link to="/products" className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold tracking-wider">
            Browse Products
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
