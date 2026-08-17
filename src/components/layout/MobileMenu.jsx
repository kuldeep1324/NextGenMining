import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../utils/constants';

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-0 right-0 bottom-0 z-50 w-[280px] mobile-overlay flex flex-col"
            style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <Link to="/" onClick={onClose} className="flex items-center gap-2">
                <img
                  src="/logo.jpg"
                  alt="NextGenMining India logo"
                  className="w-12 h-12 p-1.5 rounded-xl object-contain bg-white shadow-sm ring-1 ring-white/10"
                  loading="eager"
                />
                <span className="font-display font-bold text-lg text-[#e8edf5] tracking-wide leading-none">
                  <span className="text-[#f59e0b]">NGM</span> India
                </span>
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#64748b] hover:text-[#e8edf5] hover:bg-white/5 transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 flex flex-col gap-1 p-5 overflow-y-auto">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg font-display font-semibold text-lg tracking-wide transition-all duration-150 ${
                        isActive
                          ? 'bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20'
                          : 'text-[#94a3b8] hover:text-[#e8edf5] hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <div className="p-5 border-t border-white/5">
              <NavLink
                to="/contact"
                onClick={onClose}
                className="block w-full text-center btn-primary px-6 py-3 rounded-lg font-display font-bold tracking-wider text-white"
              >
                Enquire Now
              </NavLink>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
