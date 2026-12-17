import { useParams, Link } from 'react-router-dom';
import { Check, Clock, DollarSign, ArrowRight, FileCheck } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const related = SERVICES.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Breadcrumb
          items={[
            { label: 'Services', to: '/services' },
            { label: service.title },
          ]}
        />

        {/* Hero Header */}
        <div className="bg-white rounded-lg border border-[#D5DAE3] p-8 sm:p-10 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2F5BEA] uppercase tracking-wider">
                {service.categoryLabel}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#262A33] leading-relaxed">
                {service.heroSummary}
              </p>

              {/* In-page anchor navigation */}
              <nav aria-label="On this page" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#2F5BEA]">
                <a href="#included" className="hover:underline">What’s Included</a>
                <a href="#who" className="hover:underline">Who It’s For</a>
                <a href="#process" className="hover:underline">Our Process</a>
                <a href="#fees" className="hover:underline">Timeline &amp; Fees</a>
                <a href="#faqs" className="hover:underline">FAQs</a>
              </nav>
            </div>

            <div className="lg:w-80 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] p-6 space-y-4 shrink-0">
              <div>
                <p className="text-xs text-[#6B7280]">Starting Fee Guidance</p>
                <p className="font-serif text-2xl font-semibold text-[#1C1F26] mt-0.5">
                  {service.startingPrice}
                </p>
              </div>
              <div className="text-xs text-[#262A33] flex items-start gap-2">
                <Clock className="h-4 w-4 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{service.typicalTimeline}</span>
              </div>
              <Link
                to={`/consultation?service=${encodeURIComponent(service.title)}`}
                className="block w-full text-center px-4 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
              >
                Book Free Consultation
              </Link>
              <Link
                to={`/tools?checklist=${encodeURIComponent(service.checklistCategory)}#checklist`}
                className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#1C1F26] hover:text-[#2F5BEA]"
              >
                <FileCheck className="h-3.5 w-3.5 text-[#2F5BEA]" aria-hidden="true" />
                <span>Printable Document Checklist</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* What's Included */}
            <section id="included" className="bg-white rounded-lg border border-[#D5DAE3] p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26] mb-4">
                What’s Included
              </h2>
              <ul className="space-y-3">
                {service.whatsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#262A33] leading-relaxed">
                    <Check className="h-4 w-4 text-[#2F5BEA] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Who It's For */}
            <section id="who" className="bg-white rounded-lg border border-[#D5DAE3] p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26] mb-4">
                Who This Service Is For
              </h2>
              <ul className="space-y-2.5 text-sm text-[#262A33] leading-relaxed">
                {service.whoItIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#2F5BEA] font-semibold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Process */}
            <section id="process" className="bg-white rounded-lg border border-[#D5DAE3] p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26] mb-5">
                How We Work Together
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.process.map((step, i) => (
                  <div key={step.step} className="p-4 rounded-lg bg-[#F8F9FB] border border-[#EDF0F5]">
                    <span className="font-mono text-xs font-medium text-[#2F5BEA] tabular-nums">
                      0{i + 1}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1F26]">
                      {step.step}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B7280] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Timeline & Fees */}
            <section id="fees" className="bg-white rounded-lg border border-[#D5DAE3] p-7 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                Typical Timeline &amp; Fee Structure
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#EDF0F5]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1F26] mb-1">
                    <Clock className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                    <span>Estimated Timeline</span>
                  </div>
                  <p className="text-sm text-[#262A33]">{service.typicalTimeline}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#EDF0F5]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1F26] mb-1">
                    <DollarSign className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                    <span>Fee Structure</span>
                  </div>
                  <p className="text-sm text-[#262A33]">{service.feeStructure}</p>
                </div>
              </div>
            </section>

            {/* FAQs */}
            <section id="faqs" className="bg-white rounded-lg border border-[#D5DAE3] p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26] mb-4">
                Common Questions
              </h2>
              <div className="divide-y divide-[#EDF0F5]">
                {service.faqs.map((faq) => (
                  <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-sans text-base font-semibold text-[#1C1F26]">{faq.q}</h3>
                    <p className="mt-2 text-sm text-[#262A33] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#1C1F26]">
                Speak with a Specialist
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Have a specific contract, notice, or property timeline? Call our {SITE_CONFIG.cityState} office directly or schedule online.
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="block w-full text-center px-4 py-2.5 rounded-lg border border-[#D5DAE3] text-sm font-medium text-[#1C1F26] hover:bg-[#EDF0F5] transition-colors tabular-nums"
              >
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                to="/pricing"
                className="block text-center text-xs font-medium text-[#2F5BEA] hover:underline"
              >
                Compare All Fee Packages →
              </Link>
            </div>

            <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">
                Related {service.categoryLabel} Services
              </h3>
              <ul className="space-y-2.5">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${item.slug}`}
                      className="flex items-center justify-between text-sm text-[#262A33] hover:text-[#2F5BEA] py-1"
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#6B7280] leading-relaxed px-1">
              {service.category === 'law'
                ? SITE_CONFIG.disclaimers.law
                : service.category === 'accounting'
                  ? SITE_CONFIG.disclaimers.accounting
                  : SITE_CONFIG.disclaimers.mortgage}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
