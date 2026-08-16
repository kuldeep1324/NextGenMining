import { Link } from 'react-router-dom';
import { Globe, Send, Share2, ExternalLink, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import Container from '../common/Container';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_ADDRESS, SOCIAL_LINKS } from '../../utils/constants';

const footerLinks = {
  Company: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
  ],
  Products: [
    { label: 'ASIC Miners', to: '/products?category=ASIC+Miners' },
    { label: 'GPU Mining', to: '/products?category=GPU+Mining' },
    { label: 'Cooling Solutions', to: '/products?category=Cooling+Solutions' },
    { label: 'Power Equipment', to: '/products?category=Power+Equipment' },
  ],
  Support: [
    { label: 'All Products', to: '/products' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Get in Touch', to: '/contact' },
  ],
};

const socials = [
  { icon: Globe, href: SOCIAL_LINKS.twitter, label: 'Twitter / X' },
  { icon: Share2, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { icon: ExternalLink, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: Send, href: SOCIAL_LINKS.telegram, label: 'Telegram' },
  { icon: MessageCircle, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer
      className="border-t mt-0"
      style={{ background: '#070a11', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src="/logo.png"
                alt="NextGenMining India logo"
                className="w-8 h-8 rounded object-contain"
                loading="eager"
              />
              <span className="font-display font-bold text-[#e8edf5] tracking-wide">
                <span className="text-[#f59e0b]">NextGen</span>Mining India
              </span>
            </Link>
            <p className="text-[#475569] text-sm leading-relaxed mb-6 max-w-xs">
              India&apos;s trusted source for premium cryptocurrency mining hardware. Genuine equipment, expert guidance, reliable support.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-[#475569] mb-6">
              <a href={`mailto:${COMPANY_EMAIL}`} className="flex items-center gap-2 hover:text-[#f59e0b] transition-colors">
                <Mail size={14} /> {COMPANY_EMAIL}
              </a>
              <a href={`tel:${COMPANY_PHONE}`} className="flex items-center gap-2 hover:text-[#f59e0b] transition-colors">
                <Phone size={14} /> {COMPANY_PHONE}
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> {COMPANY_ADDRESS}
              </span>
            </div>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#f59e0b] hover:bg-[#f59e0b]/8 border border-white/5 hover:border-[#f59e0b]/20 transition-all duration-150"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-display font-semibold text-[#e8edf5] tracking-wide mb-4 text-sm">
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-[#475569] hover:text-[#94a3b8] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#334155]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <span>© {new Date().getFullYear()} NextGenMining India. All rights reserved.</span>
          <span className="font-mono text-[10px] text-[#1e2d45]">
            Crypto mining involves risk. Always do your own research.
          </span>
        </div>
      </Container>
    </footer>
  );
}
