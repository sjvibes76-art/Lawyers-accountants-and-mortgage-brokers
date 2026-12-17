import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { FirmLogo } from './FirmLogo';
import { SITE_CONFIG } from '../data/firmData';

const PRIMARY_NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Mortgage', to: '/mortgage' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Tools', to: '/tools' },
  { label: 'About', to: '/about' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Services & Practice Areas', to: '/services' },
  { label: 'Mortgage Center', to: '/mortgage' },
  { label: 'Our Team', to: '/team' },
  { label: 'Fees & Pricing', to: '/pricing' },
  { label: 'Calculators & Tools', to: '/tools' },
  { label: 'Resources & Blog', to: '/resources' },
  { label: 'Client Portal (Demo)', to: '/portal' },
  { label: 'About the Firm', to: '/about' },
  { label: 'Client Reviews', to: '/reviews' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FB]/95 backdrop-blur-sm border-b border-[#D5DAE3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          aria-label={`${SITE_CONFIG.firmName} Home`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5BEA] rounded-lg shrink-0"
        >
          <FirmLogo variant="dark" />
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#1C1F26] border-[#2F5BEA]'
                    : 'text-[#262A33] border-transparent hover:text-[#1C1F26] hover:border-[#D5DAE3]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Phone link + single Primary CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1F26] hover:text-[#2F5BEA] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#2F5BEA]" aria-hidden="true" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <Link
            to="/consultation"
            className="px-4 py-2.5 text-sm font-medium text-white bg-[#2F5BEA] hover:bg-[#2347C2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5BEA]"
          >
            Book a Free Consultation
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-[#D5DAE3] bg-white text-[#1C1F26] hover:bg-[#EDF0F5] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D5DAE3] bg-white shadow-lg">
          <div className="max-w-[1200px] mx-auto px-4 py-5 space-y-4">
            <div className="pb-3 border-b border-[#EDF0F5] flex items-center justify-between">
              <FirmLogo variant="dark" />
              <a
                href={SITE_CONFIG.phoneHref}
                className="text-sm font-medium text-[#2F5BEA] tabular-nums"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {MOBILE_ALL_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E3E9FD] text-[#1C1F26]'
                        : 'text-[#262A33] hover:bg-[#EDF0F5]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="pt-2">
              <Link
                to="/consultation"
                className="block w-full text-center px-4 py-3 text-sm font-medium text-white bg-[#2F5BEA] hover:bg-[#2347C2] rounded-lg transition-colors"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
