import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { GLOBAL_FAQS } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <Breadcrumb items={[{ label: 'FAQ' }]} />
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-[#6B7280]">
            Straightforward answers on fees, confidentiality, timelines, remote meetings, and preparation.
          </p>
        </div>

        <div className="bg-white rounded-lg border border-[#D5DAE3] divide-y divide-[#EDF0F5]">
          {GLOBAL_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8F9FB] transition-colors"
                >
                  <span className="font-serif text-lg font-semibold text-[#1C1F26]">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#2F5BEA] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[#262A33] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-lg bg-[#EDF0F5] border border-[#D5DAE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#262A33]">
            Still have a specific question about your situation?
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="px-4 py-2.5 rounded-lg border border-[#D5DAE3] bg-white text-sm font-medium text-[#1C1F26] hover:bg-[#F8F9FB]"
            >
              Contact Office
            </Link>
            <Link
              to="/consultation"
              className="px-4 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium"
            >
              Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
