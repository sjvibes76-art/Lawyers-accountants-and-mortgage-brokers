import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Accessibility } from 'lucide-react';
import { SERVICES, SITE_CONFIG, MEDIA_ASSETS } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { SafeImage } from '../components/SafeImage';
import { validateEmail, validateUSPhone } from '../utils/calculators';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[1].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!validateEmail(email)) next.email = 'Enter a valid email address.';
    if (!validateUSPhone(phone)) next.phone = 'Enter a valid 10-digit US phone number.';
    if (message.trim().length < 5) next.message = 'Please include a brief message.';

    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <Breadcrumb items={[{ label: 'Contact' }]} />
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1F26]">
              Contact Our {SITE_CONFIG.cityState} Office
            </h1>
            <p className="mt-3 text-base text-[#6B7280]">
              {SITE_CONFIG.serviceAreaNote}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-[#D5DAE3] p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Message Received</h2>
                    <p className="mt-1 text-sm text-[#262A33] leading-relaxed">
                      Thank you, {name}. Our front desk team will respond regarding <strong>{service}</strong> within 1 business day.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="text-xs font-medium text-[#2F5BEA] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1F26]">Send Us a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      US Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm tabular-nums"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[#1C1F26] mb-1">
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-[#1C1F26] mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="w-full p-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                </div>

                <p className="text-xs text-[#6B7280]">{SITE_CONFIG.disclaimers.formNotice}</p>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Office Details & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-[#D5DAE3] p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">Direct Contact &amp; Hours</h2>
              <div className="space-y-3 text-sm text-[#262A33]">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#2F5BEA] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <a href={SITE_CONFIG.phoneHref} className="font-semibold text-[#1C1F26] hover:text-[#2F5BEA] tabular-nums">
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <span className="mx-2 text-[#D5DAE3]">·</span>
                    <a href={SITE_CONFIG.smsHref} className="text-xs text-[#2F5BEA] hover:underline">
                      Text Office
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#2F5BEA] mt-1 shrink-0" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#2F5BEA]">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#2F5BEA] mt-1 shrink-0" aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2F5BEA]"
                  >
                    {SITE_CONFIG.officeAddress}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#2F5BEA] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p>{SITE_CONFIG.hours.regular}</p>
                    <p className="text-xs text-[#6B7280]">{SITE_CONFIG.hours.extended}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-[#EDF0F5]">
                  <Accessibility className="h-4 w-4 text-[#2F5BEA] mt-1 shrink-0" aria-hidden="true" />
                  <p className="text-xs text-[#6B7280] leading-relaxed">{SITE_CONFIG.parkingAccessNote}</p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.phoneHref}
                className="block w-full text-center py-3 rounded-lg bg-[#1C1F26] hover:bg-[#111317] text-white text-sm font-medium transition-colors"
              >
                Click to Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            {/* Map Location Card */}
            <div className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden">
              <div className="aspect-[16/9] relative">
                <SafeImage
                  src={MEDIA_ASSETS.officeWorkspace}
                  alt="Austin office interior workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4">
                <div className="text-xs">
                  <p className="font-semibold text-[#1C1F26]">Congress Avenue District · Austin, TX</p>
                  <p className="text-[#6B7280]">78701 · Validated 7th St Garage</p>
                </div>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#EDF0F5] hover:bg-[#D5DAE3] text-xs font-medium text-[#1C1F26] whitespace-nowrap"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
