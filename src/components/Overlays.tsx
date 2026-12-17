import { useState, useEffect, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, ArrowUp, Calendar, Phone, MessageSquare, CheckCircle2, FileText, Printer } from 'lucide-react';
import { SITE_CONFIG } from '../data/firmData';
import { validateEmail } from '../utils/calculators';

export function Overlays() {
  // Cookie banner state (React state only)
  const [cookieStatus, setCookieStatus] = useState<'pending' | 'accepted' | 'declined'>('pending');

  // Back-to-top visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Newsletter modal state: shown at most once per session automatically
  const [modalOpen, setModalOpen] = useState(false);
  const [hasAutoShownModal, setHasAutoShownModal] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Scroll & Back-to-top listener + 40% scroll trigger for Newsletter modal
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 420);

      if (!hasAutoShownModal) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 200 && scrollY / docHeight >= 0.4) {
          setHasAutoShownModal(true);
          setModalOpen(true);
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasAutoShownModal]);

  // 20-second timer trigger for Newsletter modal (once per session)
  useEffect(() => {
    if (hasAutoShownModal) return;
    const timer = window.setTimeout(() => {
      setHasAutoShownModal(true);
      setModalOpen(true);
    }, 20000);
    return () => window.clearTimeout(timer);
  }, [hasAutoShownModal]);

  // Allow explicit manual open from Resources / Home guide buttons
  useEffect(() => {
    const handleOpenRequest = () => {
      setHasAutoShownModal(true);
      setModalOpen(true);
    };
    window.addEventListener('open-guide-modal', handleOpenRequest);
    return () => window.removeEventListener('open-guide-modal', handleOpenRequest);
  }, []);

  // Lock body scroll and listen for Escape while Newsletter modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address (for example, name@domain.com).');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  return (
    <>
      {/* Desktop Floating Action Controls (Back to Top + Free Consultation) */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-30 items-center gap-2.5 no-print">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="h-11 w-11 rounded-lg bg-white border border-[#D5DAE3] text-[#1C1F26] shadow-md hover:bg-[#EDF0F5] flex items-center justify-center transition-colors"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <Link
          to="/consultation"
          className="inline-flex items-center gap-2 px-4 h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium shadow-md transition-colors whitespace-nowrap shrink-0"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Free Consultation</span>
        </Link>
      </div>

      {/* Mobile Compact Floating Call / Text / Consult Bar (<= 15% mobile viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#1C1F26] text-white border-t border-white/15 px-3 py-1.5 flex items-center justify-between gap-2 no-print">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-white/10 text-xs font-medium text-white whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#93B0FF]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={SITE_CONFIG.smsHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-white/10 text-xs font-medium text-white whitespace-nowrap"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[#93B0FF]" aria-hidden="true" />
          <span>Text</span>
        </a>
        <Link
          to="/consultation"
          className="flex-[1.35] inline-flex items-center justify-center gap-1.5 h-10 rounded-lg bg-[#2F5BEA] text-xs font-medium text-white whitespace-nowrap"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free Consult</span>
        </Link>
      </div>

      {/* Cookie Consent Banner */}
      {cookieStatus === 'pending' && (
        <aside
          aria-label="Cookie preferences"
          className="fixed bottom-14 md:bottom-5 left-3 right-3 md:right-auto md:left-5 md:max-w-sm z-30 bg-white/95 backdrop-blur-xs border border-[#D5DAE3] rounded-lg shadow-lg px-3.5 py-2.5 no-print"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] text-[#262A33] leading-snug">
              Essential browser storage only.{' '}
              <Link to="/legal#cookies" className="text-[#2F5BEA] underline hover:text-[#2347C2]">
                Cookie Notice
              </Link>
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setCookieStatus('declined')}
                className="px-2.5 py-1 text-[11px] font-medium text-[#262A33] bg-[#EDF0F5] hover:bg-[#D5DAE3] rounded-md transition-colors"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => setCookieStatus('accepted')}
                className="px-2.5 py-1 text-[11px] font-medium text-white bg-[#1C1F26] hover:bg-[#111317] rounded-md transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Newsletter Guide Modal rendered strictly via React Portal */}
      {modalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/65 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setModalOpen(false);
              }
            }}
          >
            <div className="relative w-full max-w-lg bg-white rounded-lg border border-[#D5DAE3] shadow-2xl p-6 sm:p-8 animate-fade-in">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close guide modal"
                className="absolute top-4 right-4 h-9 w-9 rounded-lg text-[#6B7280] hover:text-[#1C1F26] hover:bg-[#EDF0F5] flex items-center justify-center transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {!newsletterSubmitted ? (
                <div>
                  <p className="text-xs font-semibold text-[#2F5BEA] tracking-wide mb-2">
                    {SITE_CONFIG.newsletterGuide.badgeLabel}
                  </p>
                  <h2 id="guide-modal-title" className="font-serif text-2xl font-semibold text-[#1C1F26] pr-8">
                    {SITE_CONFIG.newsletterGuide.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                    {SITE_CONFIG.newsletterGuide.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#262A33]">
                    {SITE_CONFIG.newsletterGuide.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-[#2F5BEA] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <form onSubmit={handleNewsletterSubmit} noValidate className="mt-6 space-y-3">
                    <div>
                      <label htmlFor="newsletter-modal-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
                        Email Address
                      </label>
                      <input
                        id="newsletter-modal-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] focus:outline-none focus:border-[#2F5BEA]"
                      />
                      {newsletterError && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {newsletterError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                    >
                      Unlock Free Planning Checklist
                    </button>
                    <p className="text-[11px] text-[#6B7280] leading-relaxed">
                      {SITE_CONFIG.disclaimers.formNotice}
                    </p>
                  </form>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-[#1C1F26]">
                    <CheckCircle2 className="h-6 w-6 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                    <h2 id="guide-modal-title" className="font-serif text-xl font-semibold">
                      Your Planning Checklist Is Ready
                    </h2>
                  </div>
                  <p className="text-sm text-[#262A33] leading-relaxed">
                    Thank you, <span className="font-medium">{newsletterEmail}</span>. Your complimentary 2026 summary is unlocked right here for immediate viewing or printing.
                  </p>
                  <div className="p-4 rounded-lg bg-[#F8F9FB] border border-[#D5DAE3] space-y-2 text-xs text-[#262A33]">
                    <p className="font-semibold text-[#1C1F26]">{SITE_CONFIG.newsletterGuide.title}</p>
                    {SITE_CONFIG.newsletterGuide.bullets.map((item) => (
                      <p key={item}>• {item}</p>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to="/tools"
                      onClick={() => setModalOpen(false)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Open Full Printable Checklists</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2.5 rounded-lg border border-[#D5DAE3] text-sm font-medium text-[#1C1F26] hover:bg-[#EDF0F5] transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
