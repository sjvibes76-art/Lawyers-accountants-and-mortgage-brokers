import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, BookOpen, ArrowLeft, Download } from 'lucide-react';
import { BLOG_POSTS, TAX_DEADLINES, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { NotFoundPage } from './NotFoundPage';

export function ResourcesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState('All');

  if (slug) {
    const article = BLOG_POSTS.find((p) => p.slug === slug);
    if (!article) return <NotFoundPage />;

    return (
      <div className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6">
          <Breadcrumb
            items={[
              { label: 'Resources', to: '/resources' },
              { label: article.title },
            ]}
          />

          <article className="bg-white rounded-lg border border-[#D5DAE3] p-7 sm:p-10 space-y-6">
            <div>
              <p className="text-xs text-[#6B7280]">
                {article.category} · {article.date} · {article.readTime}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                {article.title}
              </h1>
              <p className="mt-2 text-sm font-medium text-[#2F5BEA]">By {article.author}</p>
            </div>

            <p className="text-base text-[#262A33] leading-relaxed border-b border-[#EDF0F5] pb-6">
              {article.excerpt}
            </p>

            <div className="space-y-6">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1F26]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#262A33] leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="pt-6 border-t border-[#EDF0F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1F26] hover:text-[#2F5BEA]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all resources</span>
              </Link>
              <Link
                to="/consultation"
                className="px-5 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium text-center"
              >
                Discuss This Topic with an Advisor
              </Link>
            </div>
          </article>

          <p className="mt-4 text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.accounting}</p>
        </div>
      </div>
    );
  }

  const categories = ['All', 'Legal Basics', 'Tax Strategy', 'Mortgage Market', 'Guides & Checklists'];
  const visiblePosts =
    category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <Breadcrumb items={[{ label: 'Resources & Blog' }]} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
                Guides, Tax Deadlines &amp; Advisory Briefings
              </h1>
              <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
                Plain-English guides written by our attorneys, CPAs, and mortgage strategists to help you prepare before major legal or financial milestones.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-guide-modal'))}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium self-start shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unlock 2026 Planning Checklist</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-white text-[#1C1F26] shadow-xs'
                  : 'text-[#6B7280] hover:text-[#1C1F26]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              to={`/resources/${post.slug}`}
              className="group bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div>
                <p className="text-xs text-[#6B7280]">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1F26] group-hover:text-[#2F5BEA] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-[#262A33] leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EDF0F5] flex items-center justify-between text-xs font-medium text-[#2F5BEA]">
                <span>By {post.author}</span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Article</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* US Tax Deadlines Calendar */}
        <section className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#EDF0F5] flex items-center gap-3">
            <Calendar className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                US Federal Tax Deadlines Calendar
              </h2>
              <p className="text-sm text-[#6B7280]">
                Key annual compliance dates (subject to weekend/holiday IRS shifts).
              </p>
            </div>
          </div>
          <div className="divide-y divide-[#EDF0F5]">
            {TAX_DEADLINES.map((row) => (
              <div key={row.date} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                <span className="w-40 shrink-0 font-mono text-sm font-medium text-[#2F5BEA] tabular-nums">
                  {row.date}
                </span>
                <span className="text-sm text-[#1C1F26]">{row.event}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
