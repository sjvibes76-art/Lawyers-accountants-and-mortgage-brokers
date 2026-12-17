import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
  Scale,
  Calculator,
  Home as HomeIcon,
  Clock,
  Lock,
  MessageSquareText,
} from 'lucide-react';
import {
  SITE_CONFIG,
  MEDIA_ASSETS,
  SERVICES,
  TEAM_MEMBERS,
  SUCCESS_STORIES,
  TESTIMONIALS,
  BLOG_POSTS,
  TRUST_CREDENTIALS_STRIP,
  type PracticeCategory,
} from '../data/firmData';
import { ConsultationFormCard } from '../components/ConsultationFormCard';
import { SafeImage } from '../components/SafeImage';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = Math.round(target * 0.72);
          const duration = 650;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setCount(Math.round(start + (target - start) * eased));
            if (elapsed < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

const TRUST_POINTS = [
  'Licensed & Bar/CPA/NMLS Credentialed',
  'Confidential Consultations',
  'Free Initial Consultation',
  'Clear Flat-Fee Options',
  'Responsive Within 1 Business Day',
];

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Free Consultation',
    desc: 'Meet in Austin or by video for 20–30 minutes to discuss your goals, timeline, and immediate questions.',
  },
  {
    num: '02',
    title: 'Clear Plan & Fixed Quote',
    desc: 'Receive a plain-English roadmap detailing scope, deliverables, timeline, and transparent upfront fees.',
  },
  {
    num: '03',
    title: 'We Handle the Work',
    desc: 'Your legal, tax, and mortgage specialists collaborate seamlessly while you track progress in one portal.',
  },
  {
    num: '04',
    title: 'Ongoing Support',
    desc: 'Year-round check-ins keep your estate documents, tax filings, and mortgage terms aligned as life evolves.',
  },
];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<'all' | PracticeCategory>('all');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const visibleServices =
    activeCategory === 'all'
      ? [SERVICES[1], SERVICES[3], SERVICES[6], SERVICES[11], SERVICES[12], SERVICES[13]]
      : SERVICES.filter((s) => s.category === activeCategory);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const prevTestimonial = () => {
    setTestimonialIdx((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  };

  const nextTestimonial = () => {
    setTestimonialIdx((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#1C1F26] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA_ASSETS.heroMeeting}
            alt="Attorneys and financial advisors meeting with clients in a sunlit Austin conference room"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111317]/95 via-[#1C1F26]/85 to-[#1C1F26]/70" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#93B0FF]">
                {SITE_CONFIG.cityState} · Nationwide Remote Advisory
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] text-white tracking-tight">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="text-base sm:text-lg text-[#D5DAE3] leading-relaxed max-w-2xl">
                Coordinated legal counsel, CPA tax strategy, and wholesale mortgage lending under one calm, accountable roof—built for individuals, families, and growing US businesses.
              </p>

              {/* Trust Points */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-[#E3E9FD]">
                    <Check className="h-4 w-4 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#1C1F26] hover:bg-[#EDF0F5] text-sm font-medium transition-colors"
                >
                  <span>Explore Practice Areas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#E3E9FD] hover:text-white underline underline-offset-4 transition-colors"
                >
                  <span>Calculators &amp; Checklists</span>
                </Link>
              </div>
            </div>

            {/* Right Floating Inquiry Card */}
            <div className="lg:col-span-5">
              <ConsultationFormCard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS & "AS FEATURED IN" STRIP */}
      <section className="bg-white border-b border-[#D5DAE3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#6B7280]">
            Professional Credentials &amp; Associations
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#1C1F26]">
            {TRUST_CREDENTIALS_STRIP.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS / SERVICES OVERVIEW */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
                Integrated Services
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                Legal, Tax &amp; Mortgage Counsel Built to Work Together
              </h2>
              <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
                Select a discipline below to view included deliverables, typical timelines, and transparent US fee options.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] self-start">
              {(
                [
                  { key: 'all', label: 'Featured' },
                  { key: 'law', label: 'Law (6)' },
                  { key: 'accounting', label: 'Tax & CPA (6)' },
                  { key: 'mortgage', label: 'Mortgage (6)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === tab.key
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
            {visibleServices.map((service) => {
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
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-medium text-[#6B7280]">
                        {service.categoryLabel} · {service.startingPrice}
                      </span>
                      <Icon className="h-5 w-5 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#262A33] leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#EDF0F5] flex items-center justify-between text-xs font-medium text-[#2F5BEA]">
                    <span>View scope &amp; fees</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D5DAE3]">
            <p className="text-sm text-[#6B7280]">
              Showing {visibleServices.length} of {SERVICES.length} specialized advisory services.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5BEA] hover:text-[#2347C2]"
            >
              <span>Browse all {SERVICES.length} services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS IN 4 STEPS */}
      <section className="py-16 lg:py-20 bg-[#EDF0F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
              Our Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
              From First Question to Finished Outcome in Four Clear Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.num} className="bg-white rounded-lg border border-[#D5DAE3] p-6">
                <span className="font-mono text-sm font-medium text-[#2F5BEA] tabular-nums">
                  {item.num}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#1C1F26]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#262A33] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + ANIMATED COUNTERS */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
                  Why {SITE_CONFIG.firmName}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                  Calm Expertise Without Jargon or Surprise Billing
                </h2>
                <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
                  Most households and business owners juggle three disconnected offices for legal documents, tax filings, and home financing. We coordinate all three so details never fall through the cracks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 bg-white rounded-lg border border-[#D5DAE3]">
                  <ShieldCheck className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">Experienced Advisors</h3>
                  <p className="mt-1.5 text-sm text-[#6B7280]">
                    Work directly with senior attorneys, CPAs, and certified mortgage bankers—never call centers.
                  </p>
                </div>
                <div className="p-5 bg-white rounded-lg border border-[#D5DAE3]">
                  <Clock className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">Transparent Fees</h3>
                  <p className="mt-1.5 text-sm text-[#6B7280]">
                    Written flat-fee quotes and itemized Loan Estimates provided upfront before you commit.
                  </p>
                </div>
                <div className="p-5 bg-white rounded-lg border border-[#D5DAE3]">
                  <MessageSquareText className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">Plain-English Clarity</h3>
                  <p className="mt-1.5 text-sm text-[#6B7280]">
                    Every trust clause, tax election, and closing statement explained clearly line by line.
                  </p>
                </div>
                <div className="p-5 bg-white rounded-lg border border-[#D5DAE3]">
                  <Lock className="h-5 w-5 text-[#2F5BEA] mb-2.5" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F26]">Secure Client Portal</h3>
                  <p className="mt-1.5 text-sm text-[#6B7280]">
                    Encrypted file exchange, invoice history, and advisor messaging in one place.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="rounded-lg overflow-hidden border border-[#D5DAE3] aspect-[4/3] lg:flex-1">
                <SafeImage
                  src={MEDIA_ASSETS.familyKeys}
                  alt="Smiling homeowners receiving house keys from their mortgage advisor"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 4 Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white rounded-lg border border-[#D5DAE3] p-5">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
                    <AnimatedCounter target={2400} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">Clients Served</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
                    <AnimatedCounter target={420} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">5-Star Reviews</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
                    <AnimatedCounter target={20} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">Years Experience</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
                    <AnimatedCounter target={3150} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">Closings &amp; Filings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED TEAM MEMBERS */}
      <section className="py-16 lg:py-20 bg-[#EDF0F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
                Leadership &amp; Advisors
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                Meet the Professionals Behind Your Plan
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F5BEA] hover:text-[#2347C2]"
            >
              <span>View full team ({TEAM_MEMBERS.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.slice(0, 2).map((member) => (
              <Link
                key={member.slug}
                to={`/team/${member.slug}`}
                className="group bg-white rounded-lg border border-[#D5DAE3] overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EDF0F5] overflow-hidden">
                  <SafeImage
                    src={member.photo}
                    alt={`${member.name} — ${member.title}`}
                    fallbackInitials={member.initials}
                    fallbackTitle={member.practiceLabel}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#6B7280]">{member.credentials}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-[#2F5BEA] mt-0.5">{member.title}</p>
                    <p className="mt-3 text-sm text-[#262A33] leading-relaxed">{member.shortBio}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#EDF0F5] text-xs font-medium text-[#1C1F26] inline-flex items-center gap-1.5">
                    <span>Read full biography</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#2F5BEA]" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}

            {/* 3rd Slot: Editorial Directory of Senior Counsel & Directors */}
            <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#2F5BEA]">Senior Practice Directors</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1F26]">
                  Dedicated Legal, Tax &amp; Loan Specialists
                </h3>
                <ul className="mt-4 divide-y divide-[#EDF0F5]">
                  {TEAM_MEMBERS.slice(2).map((member) => (
                    <li key={member.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        to={`/team/${member.slug}`}
                        className="group flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                            {member.name}
                          </p>
                          <p className="text-xs text-[#6B7280]">{member.title}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#D5DAE3] group-hover:text-[#2F5BEA] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-[#EDF0F5]">
                <Link to="/team" className="text-xs font-semibold text-[#2F5BEA] hover:underline">
                  Compare credentials &amp; book directly →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ANONYMIZED RESULTS & SUCCESS STORIES */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
              Representative Outcomes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
              Measurable Results Across Law, Tax &amp; Lending
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story) => (
              <div key={story.id} className="bg-white rounded-lg border border-[#D5DAE3] p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">{story.category}</p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#2F5BEA] tabular-nums">
                    {story.outcomeMetric}
                  </p>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#1C1F26]">
                    {story.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#262A33] leading-relaxed">{story.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.pastResults}</p>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER & PLATFORM BADGES */}
      <section className="py-16 lg:py-20 bg-[#EDF0F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-lg border border-[#D5DAE3] p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EDF0F5]">
              <div>
                <p className="text-xs font-semibold text-[#2F5BEA]">
                  Client Testimonials
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1F26]">
                  Trusted by Families &amp; Business Owners
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#1C1F26]">
                <span className="px-3 py-1.5 rounded-lg bg-[#E3E9FD] text-[#1C1F26] tabular-nums">
                  Google 4.9 / 5.0
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#EDF0F5] text-[#1C1F26] tabular-nums">
                  Avvo 10.0 Superb
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#EDF0F5] text-[#1C1F26] tabular-nums">
                  Yelp 5.0 Rated
                </span>
              </div>
            </div>

            <div className="py-8">
              <div className="flex items-center gap-1 mb-4" aria-label={`${currentTestimonial.rating} out of 5 stars`}>
                {Array.from({ length: currentTestimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#2F5BEA] text-[#2F5BEA]" aria-hidden="true" />
                ))}
                <span className="ml-2 text-xs text-[#6B7280]">
                  Verified {currentTestimonial.platform} Review · {currentTestimonial.service}
                </span>
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl text-[#1C1F26] leading-relaxed max-w-4xl">
                “{currentTestimonial.quote}”
              </blockquote>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#1C1F26]">{currentTestimonial.author}</p>
                  <p className="text-xs text-[#6B7280]">{currentTestimonial.role}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="h-10 w-10 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] hover:bg-[#EDF0F5] flex items-center justify-center text-[#1C1F26] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#6B7280] px-2 tabular-nums">
                    {testimonialIdx + 1} / {TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="h-10 w-10 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] hover:bg-[#EDF0F5] flex items-center justify-center text-[#1C1F26] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EDF0F5] flex items-center justify-between">
              <Link to="/reviews" className="text-sm font-semibold text-[#2F5BEA] hover:text-[#2347C2]">
                Read all client reviews →
              </Link>
              <Link to="/portal" className="text-xs text-[#6B7280] hover:text-[#1C1F26]">
                Preview Client Portal Demo →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LATEST RESOURCES / BLOG POSTS */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#2F5BEA] mb-2">
                Guides &amp; Insights
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                Practical Briefings from Our Advisors
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F5BEA] hover:text-[#2347C2]"
            >
              <span>All guides &amp; tax deadlines</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                to={`/resources/${post.slug}`}
                className="group bg-white rounded-lg border border-[#D5DAE3] p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <p className="text-xs text-[#6B7280]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#262A33] leading-relaxed">{post.excerpt}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#EDF0F5] text-xs font-medium text-[#6B7280]">
                  {post.date}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="py-16 bg-[#1C1F26] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              Let’s Talk About Your Situation
            </h2>
            <p className="mt-3 text-base text-[#D5DAE3] leading-relaxed">
              Whether you are updating a family trust, restructuring an S-Corp, resolving an IRS letter, or preparing to buy a home, our team will walk through your options with zero pressure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/consultation"
              className="px-6 py-3.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              Book a Free Consultation
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="px-6 py-3.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
