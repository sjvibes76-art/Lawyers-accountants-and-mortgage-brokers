import { Link } from 'react-router-dom';
import { FirmLogo, EqualHousingLogo } from './FirmLogo';
import { SITE_CONFIG } from '../data/firmData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ExternalLink,
} from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1F26] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand, Contact & Credentials */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label={`${SITE_CONFIG.firmName} Home`} className="inline-block">
              <FirmLogo variant="light" />
            </Link>
            <p className="text-sm text-[#D5DAE3] leading-relaxed max-w-sm">
              {SITE_CONFIG.tagline} {SITE_CONFIG.serviceAreaNote}
            </p>
            <div className="space-y-2.5 text-sm text-[#D5DAE3]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#2F5BEA] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.officeAddress}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <span className="text-white/30" aria-hidden="true">·</span>
                <a href={SITE_CONFIG.smsHref} className="hover:text-white transition-colors text-xs">
                  Text Office
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#2F5BEA] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p>{SITE_CONFIG.hours.regular}</p>
                  <p className="text-xs text-[#9CA3AF]">{SITE_CONFIG.hours.extended}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <p className="text-xs font-medium text-[#9CA3AF] mb-2.5">Connect &amp; Verified Profiles</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="h-9 w-9 rounded-lg bg-white/5 hover:bg-[#2F5BEA] border border-white/10 flex items-center justify-center text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="h-9 w-9 rounded-lg bg-white/5 hover:bg-[#2F5BEA] border border-white/10 flex items-center justify-center text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="h-9 w-9 rounded-lg bg-white/5 hover:bg-[#2F5BEA] border border-white/10 flex items-center justify-center text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="h-9 w-9 rounded-lg bg-white/5 hover:bg-[#2F5BEA] border border-white/10 flex items-center justify-center text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.googleBusiness}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 inline-flex items-center gap-1 text-xs text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <span>Google</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.avvo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 inline-flex items-center gap-1 text-xs text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <span>Avvo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.yelp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 inline-flex items-center gap-1 text-xs text-[#D5DAE3] hover:text-white transition-colors"
                >
                  <span>Yelp</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-white">Firm &amp; Clients</h3>
            <ul className="space-y-2.5 text-sm text-[#D5DAE3]">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Advisory Team</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Fees &amp; Pricing</Link></li>
              <li><Link to="/portal" className="hover:text-white transition-colors">Client Portal (Demo)</Link></li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Client Reviews</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact &amp; Map</Link></li>
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-white">Practice Areas</h3>
            <ul className="space-y-2.5 text-sm text-[#D5DAE3]">
              <li><Link to="/services/estate-planning" className="hover:text-white transition-colors">Estate Planning &amp; Trusts</Link></li>
              <li><Link to="/services/business-law" className="hover:text-white transition-colors">Business Law &amp; Formation</Link></li>
              <li><Link to="/services/family-law" className="hover:text-white transition-colors">Family Law &amp; Mediation</Link></li>
              <li><Link to="/services/tax-preparation" className="hover:text-white transition-colors">Tax Preparation &amp; CPA</Link></li>
              <li><Link to="/services/small-business-accounting" className="hover:text-white transition-colors">Small Business Accounting</Link></li>
              <li><Link to="/services/irs-resolution" className="hover:text-white transition-colors">IRS Audit &amp; Resolution</Link></li>
              <li><Link to="/mortgage" className="hover:text-white transition-colors">Mortgage Center &amp; Pre-Approval</Link></li>
            </ul>
          </div>

          {/* Column 4: Tools, Resources & Credentials */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white">Tools &amp; Credentials</h3>
            <ul className="space-y-2.5 text-sm text-[#D5DAE3]">
              <li><Link to="/tools" className="hover:text-white transition-colors">Mortgage &amp; Tax Calculators</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Guides &amp; Tax Calendar</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
              <li><Link to="/consultation" className="hover:text-white transition-colors">Book a Free Consultation</Link></li>
            </ul>

            <div className="p-4 rounded-lg bg-[#111317] border border-white/10 space-y-2 text-xs text-[#D5DAE3]">
              <p className="font-semibold text-white">Licensing &amp; Credentials</p>
              <p className="tabular-nums">{SITE_CONFIG.credentials.barNumber}</p>
              <p className="tabular-nums">{SITE_CONFIG.credentials.cpaLicense}</p>
              <div className="flex items-center gap-2 pt-1">
                <EqualHousingLogo className="h-6 w-6 text-white shrink-0" />
                <div>
                  <p className="tabular-nums text-white font-medium">{SITE_CONFIG.credentials.nmlsId}</p>
                  <a
                    href={SITE_CONFIG.credentials.nmlsConsumerAccessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#93B0FF] hover:underline"
                  >
                    NMLS Consumer Access
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimers & Legal Links */}
        <div className="pt-8 space-y-4 text-xs text-[#9CA3AF] leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <p>{SITE_CONFIG.disclaimers.law}</p>
            <p>{SITE_CONFIG.disclaimers.accounting}</p>
            <p>{SITE_CONFIG.disclaimers.mortgage}</p>
          </div>
          <p>{SITE_CONFIG.disclaimers.ccpaNotice}</p>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p>
              © {year} {SITE_CONFIG.firmName}. All rights reserved. {SITE_CONFIG.cityState}.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/legal#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/legal#terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/legal#cookies" className="hover:text-white transition-colors">Cookie Notice</Link>
              <Link to="/legal#accessibility" className="hover:text-white transition-colors">Accessibility</Link>
              <Link to="/legal#disclaimers" className="hover:text-white transition-colors">US Disclaimers</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
