import { SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';

export function LegalPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <Breadcrumb items={[{ label: 'Legal & Compliance' }]} />
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
            Legal Notices, Privacy &amp; Compliance
          </h1>
          <nav aria-label="Legal sections" className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-[#2F5BEA]">
            <a href="#privacy" className="hover:underline">Privacy Policy &amp; CCPA</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
            <a href="#cookies" className="hover:underline">Cookie Notice</a>
            <a href="#accessibility" className="hover:underline">Accessibility Statement</a>
            <a href="#disclaimers" className="hover:underline">US Regulatory Disclaimers</a>
          </nav>
        </div>

        <section id="privacy" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Privacy Policy &amp; US State Notice</h2>
          <p className="text-sm text-[#262A33] leading-relaxed">
            {SITE_CONFIG.firmName} respects your privacy. Contact details submitted through consultation or inquiry forms are used solely to respond to your request and verify conflicts of interest.
          </p>
          <p className="text-sm text-[#262A33] leading-relaxed">
            <strong>CCPA / State Privacy Rights:</strong> {SITE_CONFIG.disclaimers.ccpaNotice} To submit a privacy request, email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#2F5BEA] underline">
              {SITE_CONFIG.email}
            </a>{' '}
            or call{' '}
            <a href={SITE_CONFIG.phoneHref} className="text-[#2F5BEA] underline tabular-nums">
              {SITE_CONFIG.phoneDisplay}
            </a>.
          </p>
        </section>

        <section id="terms" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Terms of Service</h2>
          <p className="text-sm text-[#262A33] leading-relaxed">
            Content on this website—including calculators, tax deadlines, guides, and pricing tiers—is provided for general educational reference. A formal professional relationship begins only after a written engagement letter or loan application agreement is signed by both parties.
          </p>
        </section>

        <section id="cookies" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Cookie Notice</h2>
          <p className="text-sm text-[#262A33] leading-relaxed">
            We use essential session storage to maintain navigation state and remember your cookie consent selection during your visit. No third-party ad tracking profiles are sold or shared.
          </p>
        </section>

        <section id="accessibility" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Accessibility Statement</h2>
          <p className="text-sm text-[#262A33] leading-relaxed">
            {SITE_CONFIG.firmName} is committed to digital accessibility following WCAG 2.1 Level AA standards, including keyboard navigation, high-contrast typography, and screen-reader landmarks. If you encounter any barrier, please contact us at{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#2F5BEA] underline">
              {SITE_CONFIG.email}
            </a>.
          </p>
        </section>

        <section id="disclaimers" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">US Regulatory Disclaimers</h2>
          <ul className="space-y-3 text-sm text-[#262A33] leading-relaxed">
            <li><strong>Legal Disclaimer:</strong> {SITE_CONFIG.disclaimers.law}</li>
            <li><strong>Tax &amp; Accounting Disclaimer:</strong> {SITE_CONFIG.disclaimers.accounting}</li>
            <li><strong>Mortgage Lending Disclaimer:</strong> {SITE_CONFIG.disclaimers.mortgage}</li>
            <li><strong>Form Notice:</strong> {SITE_CONFIG.disclaimers.formNotice}</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
