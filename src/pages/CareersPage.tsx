import { useState, type FormEvent } from 'react';
import { CheckCircle2, Briefcase } from 'lucide-react';
import { CAREERS_POSITIONS, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { validateEmail, validateUSPhone } from '../utils/calculators';

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(CAREERS_POSITIONS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedInUrl, setLinkedInUrl] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!validateEmail(email)) next.email = 'Enter a valid email address.';
    if (!validateUSPhone(phone)) next.phone = 'Enter a valid 10-digit US phone number.';
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <Breadcrumb items={[{ label: 'Careers' }]} />
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Careers at {SITE_CONFIG.firmName}
            </h1>
            <p className="mt-3 text-base text-[#6B7280] leading-relaxed">
              We build calm, sustainable careers for attorneys, CPAs, and mortgage professionals who care deeply about clarity and client service.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Open Positions */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Open Positions</h2>
            {CAREERS_POSITIONS.map((pos) => (
              <div
                key={pos.id}
                className="bg-white rounded-lg border border-[#D5DAE3] p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#6B7280]">
                      {pos.department} · {pos.location} · {pos.type}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1F26]">
                      {pos.title}
                    </h3>
                  </div>
                  <Briefcase className="h-5 w-5 text-[#2F5BEA] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm text-[#262A33] leading-relaxed">{pos.summary}</p>
                <button
                  type="button"
                  onClick={() => setSelectedRole(pos.title)}
                  className="text-xs font-semibold text-[#2F5BEA] hover:underline"
                >
                  Apply for {pos.title} →
                </button>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-6 w-6 text-[#2F5BEA]" aria-hidden="true" />
                    <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                      Application Logged
                    </h2>
                  </div>
                  <p className="text-sm text-[#262A33] leading-relaxed">
                    Thank you, {name}. Your interest in <strong>{selectedRole}</strong> has been recorded for our hiring partners.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-medium text-[#2F5BEA] hover:underline"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} noValidate className="space-y-4">
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                    Submit Your Application
                  </h2>

                  <div>
                    <label htmlFor="car-role" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Position
                    </label>
                    <select
                      id="car-role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    >
                      {CAREERS_POSITIONS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="General Inquiry / Future Opening">General Inquiry / Future Opening</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="car-name" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Full Name
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="car-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
                        Email
                      </label>
                      <input
                        id="car-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="car-phone" className="block text-xs font-medium text-[#1C1F26] mb-1">
                        US Phone
                      </label>
                      <input
                        id="car-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="car-linkedin" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      LinkedIn or Portfolio URL (Optional)
                    </label>
                    <input
                      id="car-linkedin"
                      type="url"
                      value={linkedInUrl}
                      onChange={(e) => setLinkedInUrl(e.target.value)}
                      placeholder="https://www.linkedin.com/in/..."
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="car-note" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Background &amp; Credentials Summary
                    </label>
                    <textarea
                      id="car-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full p-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                  </div>

                  <p className="text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.formNotice}</p>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
