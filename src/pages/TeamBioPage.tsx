import { useParams, Link } from 'react-router-dom';
import { GraduationCap, Award, Globe, Calendar } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export function TeamBioPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);

  if (!member) {
    return <NotFoundPage />;
  }

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Breadcrumb
          items={[
            { label: 'Team', to: '/team' },
            { label: member.name },
          ]}
        />

        <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-[#D5DAE3] bg-[#EDF0F5]">
                <SafeImage
                  src={member.photo}
                  alt={member.name}
                  fallbackInitials={member.initials}
                  fallbackTitle={member.practiceLabel}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <Link
                to={`/consultation?advisor=${encodeURIComponent(member.name)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book with {member.name.split(',')[0]}</span>
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#2F5BEA] uppercase tracking-wider">
                  {member.practiceLabel} · {member.experienceYears} Years Experience
                </p>
                <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
                  {member.name}
                </h1>
                <p className="mt-1 text-base font-medium text-[#262A33]">{member.title}</p>
                <p className="mt-1 text-xs text-[#6B7280] tabular-nums">{member.credentials}</p>
              </div>

              <div className="space-y-4 text-base text-[#262A33] leading-relaxed">
                <p>{member.shortBio}</p>
                {member.fullBio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EDF0F5]">
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1F26] flex items-center gap-2 mb-2.5">
                    <GraduationCap className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                    <span>Education</span>
                  </h2>
                  <ul className="space-y-1.5 text-sm text-[#262A33]">
                    {member.education.map((ed) => (
                      <li key={ed}>{ed}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1F26] flex items-center gap-2 mb-2.5">
                    <Award className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                    <span>Licenses &amp; Admissions</span>
                  </h2>
                  <ul className="space-y-1.5 text-sm text-[#262A33]">
                    {member.licenses.map((lic) => (
                      <li key={lic}>{lic}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EDF0F5]">
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1F26] mb-2">Areas of Focus</h2>
                  <ul className="space-y-1 text-sm text-[#262A33]">
                    {member.areasOfFocus.map((area) => (
                      <li key={area}>• {area}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1F26] flex items-center gap-2 mb-2">
                    <Globe className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                    <span>Languages Spoken</span>
                  </h2>
                  <p className="text-sm text-[#262A33]">{member.languages.join(' · ')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
