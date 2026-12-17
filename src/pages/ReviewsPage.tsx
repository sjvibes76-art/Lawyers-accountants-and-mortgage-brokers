import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { TESTIMONIALS, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';

export function ReviewsPage() {
  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <Breadcrumb items={[{ label: 'Client Reviews' }]} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
                Client Reviews &amp; Verified Feedback
              </h1>
              <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
                Read what homeowners, families, and small business founders say about working with {SITE_CONFIG.firmName}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#1C1F26]">
              <span className="px-3.5 py-2 rounded-lg bg-[#E3E9FD] tabular-nums">Google 4.9 / 5.0</span>
              <span className="px-3.5 py-2 rounded-lg bg-white border border-[#D5DAE3] tabular-nums">Avvo 10.0 Superb</span>
              <span className="px-3.5 py-2 rounded-lg bg-white border border-[#D5DAE3] tabular-nums">Yelp 5.0 Rated</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#2F5BEA] text-[#2F5BEA]" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs text-[#6B7280]">
                    {item.platform} · {item.service}
                  </span>
                </div>
                <blockquote className="font-serif text-lg text-[#1C1F26] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EDF0F5]">
                <p className="text-sm font-semibold text-[#1C1F26]">{item.author}</p>
                <p className="text-xs text-[#6B7280]">{item.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="p-6 rounded-lg bg-[#EDF0F5] border border-[#D5DAE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280] max-w-2xl">{SITE_CONFIG.disclaimers.pastResults}</p>
          <Link
            to="/consultation"
            className="px-5 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium whitespace-nowrap text-center"
          >
            Schedule Your Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
