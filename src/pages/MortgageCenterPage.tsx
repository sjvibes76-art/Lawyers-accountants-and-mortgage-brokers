import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Calculator, ArrowRight, ShieldCheck } from 'lucide-react';
import { LOAN_PROGRAMS, MEDIA_ASSETS, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';
import { EqualHousingLogo } from '../components/FirmLogo';
import { validateEmail, validateUSPhone, validateUSZip } from '../utils/calculators';

const BUYER_GUIDE_STEPS = [
  {
    step: '01. Review Budget & Down Payment',
    detail: 'Confirm comfortable monthly PITI payments plus cash reserves—not just maximum lender approval.',
  },
  {
    step: '02. Compare Wholesale Loan Programs',
    detail: 'Evaluate Conventional, FHA, VA, and Jumbo rate sheets side by side with itemized closing costs.',
  },
  {
    step: '03. Secure Verified Pre-Approval',
    detail: 'Submit pay stubs, W-2s, or tax returns so your offer carries the strength of an underwritten approval.',
  },
  {
    step: '04. Clear Appraisal, Title & Closing',
    detail: 'Review your Closing Disclosure 3+ days prior and coordinate deed vesting with our legal team if needed.',
  },
];

export function MortgageCenterPage() {
  const [goal, setGoal] = useState('Home Purchase');
  const [targetPrice, setTargetPrice] = useState('$485,000');
  const [downPayment, setDownPayment] = useState('10% ($48,500)');
  const [creditTier, setCreditTier] = useState('720 – 759');
  const [zipCode, setZipCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handlePreApproval = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Full name is required.';
    if (!validateEmail(email)) next.email = 'Enter a valid email address.';
    if (!validateUSPhone(phone)) next.phone = 'Enter a valid 10-digit US phone number.';
    if (!validateUSZip(zipCode)) next.zipCode = 'Enter a 5-digit US property ZIP.';
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        <div>
          <Breadcrumb items={[{ label: 'Mortgage Center' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#2F5BEA] uppercase tracking-wider">
                {SITE_CONFIG.credentials.nmlsId} · Equal Housing Lender
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
                Mortgage Center &amp; Pre-Approval Start
              </h1>
              <p className="text-base text-[#262A33] leading-relaxed max-w-2xl">
                Compare wholesale Conventional, FHA, VA, USDA, and Jumbo rates from over 35 national lenders—with 21-day purchase closing reliability and zero application fees.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1C1F26] hover:bg-[#111317] text-white text-sm font-medium transition-colors"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Open Payment &amp; Refinance Calculators</span>
                </Link>
                <a
                  href="#loan-comparison"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F5BEA] hover:underline"
                >
                  <span>Compare Loan Programs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#D5DAE3] aspect-[4/3]">
                <SafeImage
                  src={MEDIA_ASSETS.familyKeys}
                  alt="Couple receiving house keys from their mortgage advisor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pre-Approval Start Form */}
        <section className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                    Pre-Approval Inquiry Logged
                  </h2>
                  <p className="mt-1 text-sm text-[#262A33]">
                    Thank you, {name}. A licensed loan strategist ({SITE_CONFIG.credentials.nmlsId}) will prepare tailored {goal.toLowerCase()} scenarios for ZIP {zipCode} within 1 business day.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#F8F9FB] border border-[#D5DAE3] text-xs text-[#262A33] grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div><span className="text-[#6B7280] block">Purpose</span><strong>{goal}</strong></div>
                <div><span className="text-[#6B7280] block">Target Price</span><strong className="tabular-nums">{targetPrice}</strong></div>
                <div><span className="text-[#6B7280] block">Down Payment</span><strong className="tabular-nums">{downPayment}</strong></div>
                <div><span className="text-[#6B7280] block">Credit Range</span><strong className="tabular-nums">{creditTier}</strong></div>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-medium text-[#2F5BEA] hover:underline"
              >
                Start another pre-approval estimate
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                  Start Your Pre-Approval Review (No Hard Credit Pull Required)
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Share basic purchase or refinance parameters to receive side-by-side wholesale program options.
                </p>
              </div>

              <form onSubmit={handlePreApproval} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="mort-goal" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Loan Goal
                    </label>
                    <select
                      id="mort-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    >
                      <option>Home Purchase</option>
                      <option>Rate &amp; Term Refinance</option>
                      <option>Cash-Out Refinance</option>
                      <option>Investment / DSCR Loan</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mort-price" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Estimated Home Value
                    </label>
                    <select
                      id="mort-price"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    >
                      <option>$300,000</option>
                      <option>$485,000</option>
                      <option>$650,000</option>
                      <option>$900,000+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mort-down" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Planned Down Payment
                    </label>
                    <select
                      id="mort-down"
                      value={downPayment}
                      onChange={(e) => setDownPayment(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    >
                      <option>0% (VA / USDA Eligible)</option>
                      <option>3% – 5% Down</option>
                      <option>10% ($48,500)</option>
                      <option>20%+ Down</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mort-credit" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Estimated Credit Score
                    </label>
                    <select
                      id="mort-credit"
                      value={creditTier}
                      onChange={(e) => setCreditTier(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    >
                      <option>760+</option>
                      <option>720 – 759</option>
                      <option>680 – 719</option>
                      <option>620 – 679</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="mort-name" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Full Name
                    </label>
                    <input
                      id="mort-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Taylor Morgan"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="mort-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Email
                    </label>
                    <input
                      id="mort-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="mort-phone" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      US Phone
                    </label>
                    <input
                      id="mort-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="mort-zip" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Property ZIP Code
                    </label>
                    <input
                      id="mort-zip"
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="78701"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    />
                    {errors.zipCode && <p className="mt-1 text-xs text-red-700">{errors.zipCode}</p>}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.formNotice}</p>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    Request Pre-Approval Scenarios
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>

        {/* Loan Comparison Table */}
        <section id="loan-comparison" className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#EDF0F5]">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
              Loan Program Comparison Matrix
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Compare minimum down payment, credit guidelines, and mortgage insurance rules across major US loan programs.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EDF0F5] text-xs font-semibold text-[#1C1F26]">
                  <th className="py-3.5 px-6">Program</th>
                  <th className="py-3.5 px-4">Min. Down</th>
                  <th className="py-3.5 px-4">Typical Credit</th>
                  <th className="py-3.5 px-4">PMI / MIP Rule</th>
                  <th className="py-3.5 px-6">Best Fit For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0F5] text-sm">
                {LOAN_PROGRAMS.map((row) => (
                  <tr key={row.program} className="hover:bg-[#F8F9FB]">
                    <td className="py-4 px-6 font-semibold text-[#1C1F26]">{row.program}</td>
                    <td className="py-4 px-4 font-medium text-[#2F5BEA] tabular-nums whitespace-nowrap">{row.minDown}</td>
                    <td className="py-4 px-4 text-[#262A33] tabular-nums whitespace-nowrap">{row.minCredit}</td>
                    <td className="py-4 px-4 text-[#262A33]">{row.pmiRule}</td>
                    <td className="py-4 px-6 text-[#6B7280]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* First-Time Buyer Guide */}
        <section>
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
              First-Time Home Buyer Step-by-Step Guide
            </h2>
            <p className="mt-1.5 text-sm text-[#6B7280]">
              Plain-English milestones from initial budget check to receiving your keys.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUYER_GUIDE_STEPS.map((item) => (
              <div key={item.step} className="bg-white rounded-lg border border-[#D5DAE3] p-6">
                <ShieldCheck className="h-5 w-5 text-[#2F5BEA] mb-3" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">{item.step}</h3>
                <p className="mt-2 text-sm text-[#262A33] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mortgage Regulatory Notice */}
        <div className="p-6 rounded-lg bg-[#EDF0F5] border border-[#D5DAE3] flex items-start gap-4 text-xs text-[#262A33] leading-relaxed">
          <EqualHousingLogo className="h-8 w-8 text-[#1C1F26] shrink-0" />
          <div className="space-y-1">
            <p className="font-semibold text-[#1C1F26]">Equal Housing Lender · {SITE_CONFIG.credentials.nmlsId}</p>
            <p>{SITE_CONFIG.disclaimers.mortgage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
