import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { NAV_LINKS, COMPANY_NAME } from '../../utils/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled ? 'navbar-scrolled py-4' : 'py-6 bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/logo.jpg"
              alt="NextGenMining India logo"
              className="w-12 h-12 p-1.5 rounded-xl object-contain bg-white shadow-sm ring-1 ring-white/10"
              loading="eager"
            />
            <span className="font-display font-bold text-[#e8edf5] tracking-wide hidden sm:block text-lg lg:text-xl leading-none">
              <span className="text-[#f59e0b]">NextGen</span>Mining
              <span className="text-[#64748b] font-medium"> India</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-display font-medium text-sm tracking-wide transition-all duration-150 ${
                    isActive
                      ? 'text-[#f59e0b] bg-[#f59e0b]/8'
                      : 'text-[#94a3b8] hover:text-[#f59e0b] hover:bg-white/4'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 btn-primary px-5 py-2.5 rounded-lg text-sm text-white font-display font-semibold tracking-wide"
            >
              Enquire Now
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg text-[#94a3b8] hover:text-[#e8edf5] hover:bg-white/5 transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
