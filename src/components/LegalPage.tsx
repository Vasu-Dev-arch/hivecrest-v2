import { ArrowLeft } from 'lucide-react';
import { COLLABORATIONS, COMPANY } from '../data/hivecrest';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
  onNavigate: (href: string, sectionId?: string) => void;
}

export function LegalPage({ kind, onNavigate }: LegalPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  const isPrivacy = kind === 'privacy';

  return (
    <div className="animate-page-in bg-[#FAF9F6] text-[#171411]">
      <section className="border-b border-[#171411]/10 bg-[#14110E] pb-16 pt-12 text-[#F5F2EC] sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#CFC6B9] transition-colors hover:text-[#F6D23B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <h1 className="mt-8 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#FAF9F6]">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h1>
          <p className="mt-4 text-[15px] text-[#B6ACA0]">
            {COMPANY.legalName}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[920px] space-y-12 px-5 sm:px-8">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  1. Overview
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  This Privacy Policy explains how {COMPANY.legalName} (“Hivecrest”) handles information when you visit this website or communicate with us regarding our software products, automation systems, and enterprise platforms.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  2. Information You Share
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  This website does not require user accounts, logins, or payment information. When you use the inquiry form on our site, your message is prepared locally in your browser so you can send it directly from your own email application to{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-[#171411] underline decoration-[#C88816]/60 underline-offset-4 hover:text-[#A56A10]"
                  >
                    {COMPANY.email}
                  </a>
                  . Information you choose to email us is used solely to respond to your inquiry and discuss potential engagement.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  3. Use of Information
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  Any contact details or project requirements you voluntarily provide via email are used strictly for business communication, answering questions about Hivecrest’s platforms, or coordinating inquiries relating to the {COLLABORATIONS.partnerName} collaboration portfolio.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  4. Data Retention &amp; Security
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  We take reasonable organisational measures to protect correspondence received through our official email channel. If you would like us to update or remove prior email correspondence, please contact us using the details below.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  5. Updates &amp; Contact
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  We may update this policy as our website or services evolve. Questions regarding privacy may be directed to {COMPANY.legalName} at {COMPANY.address}, or via email at{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-[#171411] underline decoration-[#C88816]/60 underline-offset-4 hover:text-[#A56A10]"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  By accessing this website operated by {COMPANY.legalName} (“Hivecrest”), you agree to use the information provided here strictly for lawful informational and business-inquiry purposes.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  2. In-House Platforms &amp; Collaboration Portfolio
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  The Fleet Management System, Service Desk, and Hospital Information Management System (HIMS) are presented as Hivecrest’s in-house platforms. Products listed on the Collaborations page belong to the {COLLABORATIONS.partnerName} product portfolio and are offered separately through our development collaboration.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  3. Intellectual Property
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  All branding, visual identity, copy, and product descriptions relating to {COMPANY.legalName} remain the property of Hivecrest Technologies Private Limited, while respective collaboration product marks remain the property of their owners. Content may not be copied or republished for commercial use without prior written permission.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  4. Accuracy of Information
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  Information on this website is provided as a general overview of our capabilities and platforms and may be updated from time to time without prior notice. Specific commercial terms, deliverables, and service scopes are governed solely by formal written agreements.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                  5. Contact
                </h2>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#3A3128]">
                  For questions regarding these Terms of Use, please contact {COMPANY.legalName}, {COMPANY.address}, or email{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-[#171411] underline decoration-[#C88816]/60 underline-offset-4 hover:text-[#A56A10]"
                  >
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
