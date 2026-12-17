import { Link } from 'react-router-dom';
import { Check, HelpCircle } from 'lucide-react';
import { PRICING_TIERS, FLAT_FEE_EXAMPLES, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';

const COST_FACTORS = [
  {
    title: 'Matter Complexity & Entity Count',
    desc: 'A single-member LLC or W-2 household tax return takes less review than multi-state partnerships or trusts owning out-of-state deeds.',
  },
  {
    title: 'Document Readiness',
    desc: 'Reconciled QuickBooks ledgers and organized property records keep flat fees at the lowest published tier.',
  },
  {
    title: 'Timeline & Turnaround',
    desc: 'Rush 48-hour contract reviews or urgent IRS notice responses are quoted transparently before work begins.',
  },
  {
    title: 'Bundled Cross-Discipline Scope',
    desc: 'Clients combining accounting, corporate counsel, or trust/mortgage closings receive coordinated bundle pricing.',
  },
];

export function PricingPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        <div>
          <Breadcrumb items={[{ label: 'Fees & Pricing' }]} />
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Transparent Fees &amp; Clear Engagement Pricing
            </h1>
            <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
              Every legal, tax, and mortgage engagement starts with an upfront written quote in USD—never vague hourly estimates or surprise April invoices.
            </p>
          </div>
        </div>

        {/* 3 Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-lg p-7 flex flex-col justify-between bg-white ${
                tier.featured
                  ? 'border-2 border-[#2F5BEA] shadow-md'
                  : 'border border-[#D5DAE3]'
              }`}
            >
              <div>
                {tier.featured && (
                  <p className="text-xs font-semibold text-[#2F5BEA] uppercase tracking-wider mb-2">
                    Most Selected
                  </p>
                )}
                <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">{tier.name}</h2>
                <p className="mt-1.5 text-sm text-[#6B7280]">{tier.subtitle}</p>
                <div className="mt-5 pb-5 border-b border-[#EDF0F5]">
                  <span className="font-serif text-3xl font-semibold text-[#1C1F26] tabular-nums">
                    {tier.price}
                  </span>
                  <span className="ml-2 text-xs text-[#6B7280]">{tier.unit}</span>
                </div>

                <ul className="mt-5 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#262A33]">
                      <Check className="h-4 w-4 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to={tier.ctaPath}
                  className={`block w-full text-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    tier.featured
                      ? 'bg-[#2F5BEA] hover:bg-[#2347C2] text-white'
                      : 'bg-[#1C1F26] hover:bg-[#111317] text-white'
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Itemized Flat-Fee Examples */}
        <section className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#EDF0F5]">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
              Common Flat-Fee &amp; Starting Price Examples (USD)
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Actual scope and fee confirmation is provided in writing after your free initial consultation.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EDF0F5] text-xs font-semibold text-[#1C1F26]">
                  <th className="py-3.5 px-6">Service</th>
                  <th className="py-3.5 px-4">Discipline</th>
                  <th className="py-3.5 px-4">Starting Fee</th>
                  <th className="py-3.5 px-6">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0F5] text-sm">
                {FLAT_FEE_EXAMPLES.map((row) => (
                  <tr key={row.service} className="hover:bg-[#F8F9FB]">
                    <td className="py-4 px-6 font-medium text-[#1C1F26]">{row.service}</td>
                    <td className="py-4 px-4 text-[#6B7280]">{row.category}</td>
                    <td className="py-4 px-4 font-semibold text-[#2F5BEA] tabular-nums whitespace-nowrap">
                      {row.fee}
                    </td>
                    <td className="py-4 px-6 text-[#262A33]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* What Affects Cost */}
        <section>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1F26] mb-6">
            What Affects Final Pricing?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COST_FACTORS.map((item) => (
              <div key={item.title} className="bg-white rounded-lg border border-[#D5DAE3] p-5">
                <HelpCircle className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="p-6 rounded-lg bg-[#EDF0F5] border border-[#D5DAE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#6B7280] space-y-1 max-w-2xl">
            <p>{SITE_CONFIG.disclaimers.law}</p>
            <p>{SITE_CONFIG.disclaimers.mortgage}</p>
          </div>
          <Link
            to="/consultation"
            className="px-5 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium whitespace-nowrap shrink-0 text-center"
          >
            Request a Custom Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
