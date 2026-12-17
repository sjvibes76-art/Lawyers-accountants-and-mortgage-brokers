import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS, type PracticeCategory } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';

export function TeamPage() {
  const [filter, setFilter] = useState<'all' | PracticeCategory>('all');

  const visible = filter === 'all' ? TEAM_MEMBERS : TEAM_MEMBERS.filter((m) => m.practice === filter);

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Breadcrumb items={[{ label: 'Advisory Team' }]} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Licensed Attorneys, CPAs &amp; Mortgage Strategists
            </h1>
            <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
              Every client engagement is led by experienced credentialed professionals who collaborate directly across disciplines.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF0F5] rounded-lg border border-[#D5DAE3] self-start">
            {(
              [
                { id: 'all', label: 'All Advisors' },
                { id: 'law', label: 'Legal' },
                { id: 'accounting', label: 'Tax & CPA' },
                { id: 'mortgage', label: 'Mortgage' },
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
          {visible.map((member) => (
            <div
              key={member.slug}
              className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div>
                {member.photo ? (
                  <Link to={`/team/${member.slug}`} className="block aspect-[4/3] bg-[#EDF0F5] overflow-hidden">
                    <SafeImage
                      src={member.photo}
                      alt={`${member.name} — ${member.title}`}
                      fallbackInitials={member.initials}
                      fallbackTitle={member.practiceLabel}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>
                ) : (
                  <div className="px-6 pt-6 flex items-center justify-between border-b border-[#EDF0F5] pb-4 bg-[#F8F9FB]">
                    <span className="h-12 w-12 rounded-lg bg-[#1C1F26] text-white font-serif text-lg font-semibold flex items-center justify-center">
                      {member.initials}
                    </span>
                    <span className="text-xs font-medium text-[#2F5BEA]">{member.practiceLabel}</span>
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs text-[#6B7280]">{member.credentials}</p>
                  <Link to={`/team/${member.slug}`}>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-[#1C1F26] hover:text-[#2F5BEA] transition-colors">
                      {member.name}
                    </h2>
                  </Link>
                  <p className="text-sm font-medium text-[#2F5BEA] mt-0.5">{member.title}</p>
                  <p className="mt-3 text-sm text-[#262A33] leading-relaxed">{member.shortBio}</p>
                  <p className="mt-3 text-xs text-[#6B7280]">
                    Languages: {member.languages.join(', ')} · {member.experienceYears} yrs exp.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#EDF0F5] flex items-center justify-between">
                <Link
                  to={`/team/${member.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1F26] hover:text-[#2F5BEA]"
                >
                  <span>Full Bio</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to={`/consultation?advisor=${encodeURIComponent(member.name)}`}
                  className="text-xs font-semibold text-[#2F5BEA] hover:underline"
                >
                  Book with {member.name.split(',')[0].split(' ')[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
