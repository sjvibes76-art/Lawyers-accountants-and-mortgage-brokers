import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Calculator, Home as HomeIcon } from 'lucide-react';
import { SERVICES, type PracticeCategory } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';

export function ServicesPage() {
  const [filter, setFilter] = useState<'all' | PracticeCategory>('all');

  const filtered = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Breadcrumb items={[{ label: 'Practice Areas & Services' }]} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Practice Areas &amp; Advisory Services
            </h1>
            <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
              Explore our full scope of US legal counsel, CPA accounting and tax services, and wholesale mortgage programs. Click any service to view deliverables, timelines, and transparent fee ranges.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] self-start">
            {(
              [
                { id: 'all', label: 'All (18)' },
                { id: 'law', label: 'Legal Counsel (6)' },
                { id: 'accounting', label: 'Tax & CPA (6)' },
                { id: 'mortgage', label: 'Mortgage (6)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-[#1C1F26] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#1C1F26]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => {
            const Icon =
              service.category === 'law'
                ? Scale
                : service.category === 'accounting'
                  ? Calculator
                  : HomeIcon;

            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group bg-white rounded-lg border border-[#D5DAE3] p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-medium text-[#6B7280]">
                      {service.categoryLabel} · {service.startingPrice}
                    </span>
                    <Icon className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#262A33] leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <p className="mt-3 text-xs text-[#6B7280]">
                    Typical timeline: {service.typicalTimeline}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EDF0F5] flex items-center justify-between text-xs font-medium text-[#2F5BEA]">
                  <span>Full details &amp; checklist</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
