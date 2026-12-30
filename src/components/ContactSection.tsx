import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';
import {
  buildInquiryMailto,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/site';
import { ChoreographedBlock } from './Choreography';

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedHref(null);
      return;
    }
    const mailto = buildInquiryMailto(values);
    setSubmittedHref(mailto);
  };

  const resetForm = () => {
    setValues({ name: '', email: '', topic: 'General Inquiry', message: '' });
    setErrors({});
    setSubmittedHref(null);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-[68px] overflow-hidden bg-[#FAF9F6] py-24 text-[#171411] sm:py-28 lg:py-32"
    >
      {/* Subtle drifting sunlit ambient halo */}
      <div
        aria-hidden="true"
        className="contact-sun-glow pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(233,177,42,0.14) 0%, rgba(200,136,22,0.04) 52%, rgba(250,249,246,0) 76%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Contact information */}
          <ChoreographedBlock variant="slide-left" className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#171411]">
              Get in Touch
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-[1.68] text-[#595147]">
              Reach out to discuss our enterprise platforms, automation systems, or collaboration inquiries.
            </p>

            <div className="mt-10 divide-y divide-[#171411]/10 border-y border-[#171411]/10">
              <div className="py-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C88816]" aria-hidden="true" />
                  <div>
                    <div className="text-[13px] font-medium text-[#595147]">Registered Office</div>
                    <address className="mt-1.5 not-italic text-[16px] font-medium leading-relaxed text-[#171411]">
                      {COMPANY.legalName}
                      <br />
                      {COMPANY.address}
                    </address>
                  </div>
                </div>
              </div>

              <div className="py-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#C88816]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-[#595147]">Email</div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="break-all text-[16px] font-medium text-[#171411] underline decoration-[#C88816]/50 underline-offset-4 transition-colors hover:text-[#A56A10]"
                      >
                        {COMPANY.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#171411]/15 px-3 py-1.5 text-[12px] font-medium text-[#171411] transition-colors hover:border-[#C88816] hover:text-[#A56A10] whitespace-nowrap shrink-0"
                        aria-label="Copy email address"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ChoreographedBlock>

          {/* Right column: Inquiry composer */}
          <ChoreographedBlock variant="slide-right" delayMs={100} className="lg:col-span-7">
            <div className="rounded-sm border border-[#171411]/12 bg-[#F2F1EE] p-6 sm:p-9 lg:p-10">
              {submittedHref ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171411] text-[#F6D23B]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                    Your message is ready to send
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#595147]">
                    Open your email client below to deliver your inquiry directly to{' '}
                    <span className="font-medium text-[#171411]">{COMPANY.email}</span>.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={submittedHref}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#171411] px-6 py-3 text-[14px] font-medium text-[#FAF9F6] transition-colors hover:bg-[#C88816] hover:text-[#171411]"
                    >
                      <span>Open Email Client</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[46px] items-center px-4 py-3 text-[14px] font-medium text-[#595147] underline underline-offset-4 transition-colors hover:text-[#171411]"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#171411]">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-sm border border-[#171411]/18 bg-[#FAF9F6] px-4 py-3 text-base text-[#171411] placeholder:text-[#6F665B]/70 transition-colors focus:border-[#C88816] focus:outline-none sm:text-sm"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-[13px] font-medium text-[#9A3412]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#171411]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-sm border border-[#171411]/18 bg-[#FAF9F6] px-4 py-3 text-base text-[#171411] placeholder:text-[#6F665B]/70 transition-colors focus:border-[#C88816] focus:outline-none sm:text-sm"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-[13px] font-medium text-[#9A3412]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-[13px] font-medium text-[#171411]">
                      Subject
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={values.topic}
                      onChange={(e) => setValues((prev) => ({ ...prev, topic: e.target.value }))}
                      className="mt-2 block min-h-[46px] w-full rounded-sm border border-[#171411]/18 bg-[#FAF9F6] px-4 py-3 text-base text-[#171411] transition-colors focus:border-[#C88816] focus:outline-none sm:text-sm"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      {IN_HOUSE_PLATFORMS.map((platform) => (
                        <option key={platform.id} value={platform.title}>
                          {platform.title}
                        </option>
                      ))}
                      <option value="Collaborations (GJ Global Portfolio)">
                        Collaborations – GJ Global Portfolio
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#171411]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell us about your operational requirements or question."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 block min-h-[46px] w-full resize-y rounded-sm border border-[#171411]/18 bg-[#FAF9F6] px-4 py-3 text-base text-[#171411] placeholder:text-[#6F665B]/70 transition-colors focus:border-[#C88816] focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-[13px] font-medium text-[#9A3412]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#171411] px-7 py-3 text-[14px] font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#C88816] hover:text-[#171411]"
                    >
                      Prepare Inquiry Email
                    </button>
                    <span className="text-[13px] text-[#595147]">
                      Opens directly with {COMPANY.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </ChoreographedBlock>
        </div>
      </div>
    </section>
  );
}
