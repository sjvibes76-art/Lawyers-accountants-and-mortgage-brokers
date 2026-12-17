import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../data/firmData';
import { validateEmail, validateUSPhone } from '../utils/calculators';

const HELP_OPTIONS = [
  'Estate Planning (Will / Trust)',
  'Business Law & Entity Formation',
  'Family Law or Real Estate Law',
  'Personal or Business Tax Preparation',
  'Small Business Accounting & Payroll',
  'IRS Notice or Audit Resolution',
  'Home Purchase or Refinance Mortgage',
  'General Advisory Inquiry',
];

export function ConsultationFormCard({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(HELP_OPTIONS[0]);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!validateUSPhone(phone)) {
      nextErrors.phone = 'Enter a valid 10-digit US phone number.';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-lg border border-[#D5DAE3] shadow-lg p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-semibold text-[#1C1F26]">Consultation Request Received</h3>
            <p className="text-sm text-[#262A33] leading-relaxed">
              Thank you, <span className="font-medium">{name}</span>. Our intake coordinator has logged your request regarding{' '}
              <span className="font-medium">{topic}</span> and will reach out to <span className="tabular-nums font-medium">{phone}</span> within 1 business day.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setEmail('');
                }}
                className="text-xs font-medium text-[#2F5BEA] hover:underline"
              >
                Submit another request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-[#D5DAE3] shadow-lg p-6 sm:p-7">
      <div className="mb-4">
        <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">Request a Free Consultation</h2>
        <p className="mt-1 text-xs text-[#6B7280]">
          Speak directly with a licensed advisor within 1 business day.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div>
          <label htmlFor="hero-name" className="block text-xs font-medium text-[#1C1F26] mb-1">
            Full Name
          </label>
          <input
            id="hero-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Taylor"
            className="w-full h-10 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] focus:outline-none focus:border-[#2F5BEA]"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div className={compact ? 'space-y-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
          <div>
            <label htmlFor="hero-phone" className="block text-xs font-medium text-[#1C1F26] mb-1">
              US Phone
            </label>
            <input
              id="hero-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(555) 234-5678"
              className="w-full h-10 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] focus:outline-none focus:border-[#2F5BEA] tabular-nums"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="hero-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
              Email Address
            </label>
            <input
              id="hero-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full h-10 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] focus:outline-none focus:border-[#2F5BEA]"
            />
            {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="hero-topic" className="block text-xs font-medium text-[#1C1F26] mb-1">
            How can we help?
          </label>
          <select
            id="hero-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] focus:outline-none focus:border-[#2F5BEA]"
          >
            {HELP_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
        >
          Request a Free Consultation
        </button>

        <p className="flex items-start gap-1.5 text-[11px] text-[#6B7280] leading-snug pt-0.5">
          <Lock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#6B7280]" aria-hidden="true" />
          <span>{SITE_CONFIG.disclaimers.formNotice}</span>
        </p>
      </form>
    </div>
  );
}
