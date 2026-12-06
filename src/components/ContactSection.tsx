import {CheckCircle2, ExternalLink, Send} from 'lucide-react';
import {FaLinkedin} from 'react-icons/fa';
import {SiGmail, SiInstagram, SiWhatsapp} from 'react-icons/si';
import {type FormEvent, useEffect, useState} from 'react';
import {type ServiceId, SITE_CONFIG} from '../data/siteContent';
import {FadeInSection} from './FadeInSection';

interface ContactSectionProps {
  selectedService: ServiceId;
}

export function ContactSection({selectedService}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceId>(selectedService);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!trimmedMessage) {
      setError('Please share a brief message about your video project.');
      return;
    }

    const subject = `Video Editing Inquiry — ${service} (${trimmedName})`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Service: ${service}`,
      '',
      'Project Details:',
      trimmedMessage,
    ].join('\n');

    const mailtoLink = `mailto:${encodeURIComponent(
      SITE_CONFIG.contact.email
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmittedMailto(mailtoLink);
    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="bg-[#0A0A0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s Work Together
            </h2>
            <p className="mt-2 text-sm text-neutral-400 sm:text-base">
              Tell me about your footage, deadline, and goals. Your email app will open ready to send.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Mailto Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/8 bg-[#141414] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-neutral-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors focus:border-[#F5A623] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-neutral-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors focus:border-[#F5A623] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  Service
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceId)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#F5A623] focus:outline-none"
                >
                  {SITE_CONFIG.serviceOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#141414] text-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-neutral-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share footage length, target platform, style references, or your deadline..."
                  className="mt-2 w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors focus:border-[#F5A623] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-200"
                >
                  {error}
                </p>
              )}

              {submittedMailto && (
                <div
                  role="status"
                  className="mt-4 flex flex-col gap-2 rounded-lg border border-[#F5A623]/40 bg-[#F5A623]/10 p-3.5 text-xs text-neutral-100 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5A623]" />
                    <span>Your email draft is ready. If it didn’t open automatically:</span>
                  </div>
                  <a
                    href={submittedMailto}
                    className="inline-flex items-center gap-1 font-bold text-[#F5A623] underline underline-offset-2 whitespace-nowrap"
                  >
                    <span>Open Email App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5A623] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-all duration-200 hover:bg-[#FFB845] hover:shadow-[0_0_24px_rgba(245,166,35,0.35)] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Inquiry via Email</span>
              </button>
            </form>

            {/* Direct Contact Panel beside the form */}
            <aside className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#141414] p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Prefer reaching out directly? Message me on WhatsApp, send an email, or connect on Instagram or LinkedIn to discuss your next edit.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F5A623]/60 hover:shadow-[0_0_20px_rgba(245,166,35,0.12)]"
                  >
                    <span className="flex items-center gap-3 truncate">
                      <SiGmail className="h-5 w-5 shrink-0 text-[#EA4335]" />
                      <span className="truncate">Email · {SITE_CONFIG.contact.email}</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-neutral-400" />
                  </a>

                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F5A623]/60 hover:shadow-[0_0_20px_rgba(245,166,35,0.12)]"
                  >
                    <span className="flex items-center gap-3">
                      <SiWhatsapp className="h-5 w-5 shrink-0 text-[#25D366]" />
                      <span>WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-neutral-400" />
                  </a>

                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F5A623]/60 hover:shadow-[0_0_20px_rgba(245,166,35,0.12)]"
                  >
                    <span className="flex items-center gap-3">
                      <SiInstagram className="h-5 w-5 shrink-0 text-[#E1306C]" />
                      <span>Instagram</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-neutral-400" />
                  </a>

                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#F5A623]/60 hover:shadow-[0_0_20px_rgba(245,166,35,0.12)]"
                  >
                    <span className="flex items-center gap-3">
                      <FaLinkedin className="h-5 w-5 shrink-0 text-[#0A66C2]" />
                      <span>LinkedIn Profile</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-neutral-400" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/8 pt-5 text-xs text-neutral-400">
                <p className="font-medium text-neutral-300">
                  Based in Nigeria, working with clients worldwide.
                </p>
                <p className="mt-1">
                  Available for creators &amp; brands in Nigeria and worldwide.
                </p>
              </div>
            </aside>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
