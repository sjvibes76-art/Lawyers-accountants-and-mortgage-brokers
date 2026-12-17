import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Users, Building2 } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG, TRUST_CREDENTIALS_STRIP } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';

const VALUES = [
  {
    title: 'Plain-English Advice',
    desc: 'We translate statutory language, IRS codes, and mortgage closing disclosures into direct recommendations you can act on.',
  },
  {
    title: 'Cross-Discipline Accountability',
    desc: 'Attorneys, CPAs, and loan officers sit at the same table so tax deductions never conflict with mortgage qualifying or trust deeds.',
  },
  {
    title: 'Upfront Fee Clarity',
    desc: 'Flat-fee engagement letters and itemized Loan Estimates ensure you know costs before work begins.',
  },
  {
    title: 'Community Stewardship',
    desc: 'Our team provides pro bono estate clinics for Central Texas first responders and financial literacy workshops for first-time buyers.',
  },
];

export function AboutPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        <div>
          <Breadcrumb items={[{ label: 'About the Firm' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#2F5BEA] uppercase tracking-wider">
                Our Story · {SITE_CONFIG.cityState}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
                One Advisory Firm Built Around Real-Life Decisions
              </h1>
              <p className="text-base text-[#262A33] leading-relaxed">
                {SITE_CONFIG.firmName} was founded in Austin with a straightforward observation: major household and business milestones rarely fit inside a single silo. Buying a home affects your estate plan; forming an S-Corp changes your tax return and mortgage underwriting.
              </p>
              <p className="text-base text-[#6B7280] leading-relaxed">
                By uniting licensed attorneys, CPAs, and mortgage strategists in one calm, modern practice, we save clients months of fragmented coordination.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/team"
                  className="px-5 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                >
                  Meet Our Team
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-3 rounded-lg border border-[#D5DAE3] bg-white hover:bg-[#EDF0F5] text-sm font-medium text-[#1C1F26] transition-colors"
                >
                  Visit Our Austin Office
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-lg overflow-hidden border border-[#D5DAE3] aspect-[16/9]">
                <SafeImage
                  src={MEDIA_ASSETS.taxConsultation}
                  alt="Advisors reviewing tax schedules and real estate closing binders"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <section>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26] mb-6">
            Mission &amp; Operating Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-lg border border-[#D5DAE3] p-6">
                <ShieldCheck className="h-5 w-5 text-[#2F5BEA] mb-3" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">{v.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Licenses & Memberships */}
        <section className="bg-white rounded-lg border border-[#D5DAE3] p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Award className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#1C1F26]">Licenses &amp; Standing</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#262A33] tabular-nums">
              <li>{SITE_CONFIG.credentials.barNumber}</li>
              <li>{SITE_CONFIG.credentials.cpaLicense}</li>
              <li>{SITE_CONFIG.credentials.nmlsId}</li>
            </ul>
          </div>
          <div>
            <Building2 className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#1C1F26]">Jurisdiction &amp; Reach</h3>
            <p className="mt-3 text-sm text-[#262A33] leading-relaxed">
              {SITE_CONFIG.credentials.licensedStates}. {SITE_CONFIG.serviceAreaNote}
            </p>
          </div>
          <div>
            <Users className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#1C1F26]">Memberships</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#262A33]">
              {TRUST_CREDENTIALS_STRIP.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
