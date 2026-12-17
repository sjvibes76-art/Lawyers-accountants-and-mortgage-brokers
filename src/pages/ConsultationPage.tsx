import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Lock, Upload, FileText } from 'lucide-react';
import { SERVICES, SITE_CONFIG, TEAM_MEMBERS } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { validateEmail, validateUSPhone, validateUSZip } from '../utils/calculators';

const TIME_SLOTS = [
  '9:00 AM – 10:00 AM CT',
  '11:00 AM – 12:00 PM CT',
  '2:00 PM – 3:00 PM CT',
  '4:00 PM – 5:00 PM CT',
  'Evening / Weekend by Request',
];

export function ConsultationPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[1].title;
  const initialAdvisor = searchParams.get('advisor') || 'First Available Specialist';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceNeeded, setServiceNeeded] = useState(initialService);
  const [preferredAdvisor, setPreferredAdvisor] = useState(initialAdvisor);
  const [urgency, setUrgency] = useState('Within 1–2 weeks');
  const [description, setDescription] = useState('');

  const [contactMethod, setContactMethod] = useState<'Video Conference' | 'Phone Call' | 'Austin Office'>('Video Conference');
  const [preferredDate, setPreferredDate] = useState('2026-12-22');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; sizeKb: number } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({ name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)) });
    }
  };

  const nextStep1 = () => {
    if (description.trim().length < 8) {
      setErrors({ description: 'Please share a brief 1–2 sentence overview so we assign the right advisor.' });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const nextStep2 = () => {
    if (!preferredDate) {
      setErrors({ preferredDate: 'Please choose a preferred date.' });
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleFinalSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Full name is required.';
    if (!validateEmail(email)) nextErrors.email = 'Enter a valid email address.';
    if (!validateUSPhone(phone)) nextErrors.phone = 'Enter a valid 10-digit US phone number.';
    if (!validateUSZip(zipCode)) nextErrors.zipCode = 'Enter a valid 5-digit US ZIP code.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setConfirmed(true);
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        <Breadcrumb items={[{ label: 'Free Consultation' }]} />

        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
            Book a Free Consultation
          </h1>
          <p className="mt-2 text-base text-[#6B7280]">
            Complete three quick steps to schedule your confidential 20–30 minute consultation.
          </p>
        </div>

        {confirmed ? (
          <div className="bg-white rounded-lg border border-[#D5DAE3] p-8 space-y-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-7 w-7 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">
                  Consultation Request Confirmed
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Reference summary generated for {fullName}. Our intake coordinator will confirm your calendar slot within 1 business day.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F9FB] rounded-lg border border-[#D5DAE3] p-5 text-sm">
              <div>
                <p className="text-xs text-[#6B7280]">Service Area</p>
                <p className="font-medium text-[#1C1F26]">{serviceNeeded}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Requested Advisor</p>
                <p className="font-medium text-[#1C1F26]">{preferredAdvisor}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Format &amp; Slot</p>
                <p className="font-medium text-[#1C1F26]">
                  {contactMethod} · {preferredDate} · {preferredTime}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Urgency</p>
                <p className="font-medium text-[#1C1F26]">{urgency}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280]">Contact Details</p>
                <p className="font-medium text-[#1C1F26] tabular-nums">
                  {email} · {phone} · ZIP {zipCode}
                </p>
              </div>
              {attachedFile && (
                <div>
                  <p className="text-xs text-[#6B7280]">Previewed Attachment</p>
                  <p className="font-medium text-[#1C1F26] tabular-nums">
                    {attachedFile.name} ({attachedFile.sizeKb} KB)
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/tools"
                className="px-5 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
              >
                Prepare with Printable Checklist
              </Link>
              <Link
                to="/"
                className="px-5 py-2.5 rounded-lg border border-[#D5DAE3] text-sm font-medium text-[#1C1F26] hover:bg-[#EDF0F5] transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
            {/* Step Indicator */}
            <div className="grid grid-cols-3 gap-3 pb-6 mb-6 border-b border-[#EDF0F5]">
              {[
                { num: 1, title: '01. Service & Scope' },
                { num: 2, title: '02. Format & Schedule' },
                { num: 3, title: '03. Contact Details' },
              ].map((s) => (
                <div
                  key={s.num}
                  className={`p-3 rounded-lg border text-xs sm:text-sm font-medium ${
                    step === s.num
                      ? 'bg-[#E3E9FD] border-[#2F5BEA] text-[#1C1F26]'
                      : step > s.num
                        ? 'bg-[#EDF0F5] border-[#D5DAE3] text-[#1C1F26]'
                        : 'bg-[#F8F9FB] border-[#EDF0F5] text-[#6B7280]'
                  }`}
                >
                  {s.title}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-service" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Service Needed
                    </label>
                    <select
                      id="consult-service"
                      value={serviceNeeded}
                      onChange={(e) => setServiceNeeded(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.categoryLabel} — {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="consult-advisor" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Preferred Advisor (Optional)
                    </label>
                    <select
                      id="consult-advisor"
                      value={preferredAdvisor}
                      onChange={(e) => setPreferredAdvisor(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    >
                      <option value="First Available Specialist">First Available Specialist</option>
                      {TEAM_MEMBERS.map((m) => (
                        <option key={m.slug} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-urgency" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                    Timeline / Urgency
                  </label>
                  <select
                    id="consult-urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                  >
                    <option value="Urgent (Active deadline / closing / IRS notice)">
                      Urgent (Active deadline / closing / IRS notice)
                    </option>
                    <option value="Within 1–2 weeks">Within 1–2 weeks</option>
                    <option value="Planning ahead (1–3 months)">Planning ahead (1–3 months)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="consult-desc" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                    Brief Overview of Your Goals
                  </label>
                  <textarea
                    id="consult-desc"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Example: Looking to set up a family living trust and review our S-Corp tax setup before year-end."
                    className="w-full p-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                  />
                  {errors.description && <p className="mt-1 text-xs text-red-700">{errors.description}</p>}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-[#6B7280] flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SITE_CONFIG.disclaimers.formNotice}</span>
                  </p>
                  <button
                    type="button"
                    onClick={nextStep1}
                    className="px-6 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                  >
                    Continue to Schedule
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <p className="block text-xs font-medium text-[#1C1F26] mb-2">Preferred Contact Method</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['Video Conference', 'Phone Call', 'Austin Office'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactMethod(method)}
                        className={`p-3.5 rounded-lg border text-sm font-medium text-left transition-colors ${
                          contactMethod === method
                            ? 'bg-[#E3E9FD] border-[#2F5BEA] text-[#1C1F26]'
                            : 'bg-[#F8F9FB] border-[#D5DAE3] text-[#262A33] hover:bg-[#EDF0F5]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-date" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="consult-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    />
                    {errors.preferredDate && <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>}
                  </div>

                  <div>
                    <label htmlFor="consult-time" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Preferred Time Window
                    </label>
                    <select
                      id="consult-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-lg border border-[#D5DAE3] text-sm font-medium text-[#1C1F26] hover:bg-[#EDF0F5]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep2}
                    className="px-6 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                  >
                    Continue to Contact Details
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleFinalSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-fullname" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="consult-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="consult-email" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="consult-phone" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      US Phone Number
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] tabular-nums"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="consult-zip" className="block text-xs font-medium text-[#1C1F26] mb-1.5">
                      US ZIP Code
                    </label>
                    <input
                      id="consult-zip"
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="78701"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26] tabular-nums"
                    />
                    {errors.zipCode && <p className="mt-1 text-xs text-red-700">{errors.zipCode}</p>}
                  </div>
                </div>

                {/* Optional document preview */}
                <div className="p-4 rounded-lg border border-dashed border-[#D5DAE3] bg-[#F8F9FB]">
                  <label htmlFor="consult-file" className="flex items-center justify-between gap-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Upload className="h-5 w-5 text-[#2F5BEA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#1C1F26]">
                          Optional Non-Confidential Document Preview
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          Attach a draft contract or timeline summary (local preview only — do not upload SSNs or sensitive IDs).
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-lg border border-[#D5DAE3] bg-white text-xs font-medium text-[#1C1F26] shrink-0">
                      Choose File
                    </span>
                    <input id="consult-file" type="file" onChange={handleFileChange} className="sr-only" />
                  </label>
                  {attachedFile && (
                    <div className="mt-3 pt-3 border-t border-[#D5DAE3] flex items-center gap-2 text-xs text-[#1C1F26]">
                      <FileText className="h-4 w-4 text-[#2F5BEA]" aria-hidden="true" />
                      <span className="font-medium">{attachedFile.name}</span>
                      <span className="text-[#6B7280] tabular-nums">({attachedFile.sizeKb} KB)</span>
                    </div>
                  )}
                </div>

                <div className="p-3.5 rounded-lg bg-[#EDF0F5] text-xs text-[#262A33] leading-relaxed">
                  <strong>Confidentiality Notice:</strong> {SITE_CONFIG.disclaimers.formNotice} Submitting this form requests an initial consultation and does not create an attorney-client, CPA-client, or lending commitment.
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-lg border border-[#D5DAE3] text-sm font-medium text-[#1C1F26] hover:bg-[#EDF0F5]"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                  >
                    Confirm Free Consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
