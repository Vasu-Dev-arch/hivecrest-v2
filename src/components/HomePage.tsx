import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { COLLABORATIONS, COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';
import { ChoreographedBlock, useReveal, useScrollProgress } from './Choreography';
import { ContactSection } from './ContactSection';
import { HexSphereArt } from './HexSphereArt';
import { LivingWaveCanvas } from './LivingWaveCanvas';
import { PlatformSchematic } from './PlatformSchematics';
import { DpiitEmblem, ItntEmblem } from './RecognitionEmblems';

interface HomePageProps {
  onNavigate: (href: string, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { ref: collabRef, progress: collabProgress } = useScrollProgress();
  const { ref: founderRef, visible: founderVisible } = useReveal(0.08);
  const [founderExpanded, setFounderExpanded] = useState(false);
  const domainNames = COLLABORATIONS.domains.map((d) => d.name);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(href, sectionId);
  };

  return (
    <div className="animate-page-in">
      {/* 1. MINIMAL LIVING HERO — Tagline Statement + Animated Hexagonal Metallic Sphere */}
      <section className="relative overflow-hidden bg-[#FAF9F6] pb-14 pt-8 sm:pb-16 sm:pt-10 lg:flex lg:min-h-[calc(100svh-88px)] lg:items-center lg:pb-12 lg:pt-8">
        {/* Subtle living ambient wave strata flowing quietly behind the hero */}
        <div className="pointer-events-none absolute inset-0 opacity-65" aria-hidden="true">
          <LivingWaveCanvas tone="light" />
        </div>

        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: Minimal, commanding hero copy */}
            <div className="lg:col-span-7">
              <h1 className="animate-hero-1 max-w-[20ch] font-display text-[clamp(2.55rem,4.9vw,4.55rem)] font-semibold leading-[1.04] tracking-[-0.032em] text-[#14110E]">
                {COMPANY.tagline}
              </h1>

              <p className="animate-hero-2 mt-7 max-w-[46ch] text-[16px] leading-[1.68] text-[#595147] sm:text-[18px]">
                {COMPANY.legalName} — intelligent software, automation systems, and enterprise platforms.
              </p>

              <div className="animate-hero-3 mt-10 flex flex-wrap items-center gap-7">
                <a
                  href="/#works"
                  onClick={(e) => handleLink(e, '/', 'works')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#14110E] px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#C88816] hover:text-[#14110E]"
                >
                  <span>Explore Our Works</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="/#about"
                  onClick={(e) => handleLink(e, '/', 'about')}
                  className="nav-underline inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#171411] transition-colors hover:text-[#A56A10]"
                >
                  <span>About Us</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Premium animated metallic hexagonal sphere */}
            <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
              <HexSphereArt />
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric sweeping arc transition from Hero into About Us */}
      <div className="relative -mb-px bg-[#FAF9F6]" aria-hidden="true">
        <svg viewBox="0 0 1440 52" fill="none" className="block h-[28px] w-full sm:h-[40px] lg:h-[52px]" preserveAspectRatio="none">
          <path d="M0 44C420 6 920 48 1440 10V52H0V44Z" fill="#F2F1EE" />
          <path
            d="M0 44C420 6 920 48 1440 10"
            stroke="#C88816"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 2. ABOUT US — Second Section: Company Story + Sculpted Brand Emblem */}
      <section
        id="about"
        className="relative scroll-mt-[68px] overflow-hidden bg-[#F2F1EE] py-24 text-[#171411] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Sculpted metallic wave sphere emblem (company logo) with living counter-rotating orbits */}
            <ChoreographedBlock
              variant="slide-left"
              className="flex items-center justify-center lg:col-span-5"
            >
              <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[360px]">
                <svg
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <g className="about-orbit-cw">
                    <circle cx="200" cy="200" r="190" fill="none" stroke="#171411" strokeOpacity="0.11" strokeWidth="1" />
                    <circle cx="200" cy="10" r="3.5" fill="#C88816" fillOpacity="0.85" />
                    <circle cx="200" cy="390" r="2.2" fill="#171411" fillOpacity="0.4" />
                  </g>
                  <g className="about-orbit-ccw">
                    <circle
                      cx="200"
                      cy="200"
                      r="172"
                      fill="none"
                      stroke="#C88816"
                      strokeOpacity="0.34"
                      strokeWidth="1.1"
                      strokeDasharray="6 8"
                    />
                    <circle cx="372" cy="200" r="3" fill="#E9B12A" />
                  </g>
                </svg>
                <div
                  className="about-crest-float mix-blend-multiply relative flex aspect-square w-[90%] items-center justify-center p-3"
                  style={{
                    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 42%, transparent 66%)',
                    maskImage: 'radial-gradient(circle at 50% 50%, #000 42%, transparent 66%)',
                  }}
                >
                  <img
                    src={COMPANY.logoSrc}
                    alt={`${COMPANY.legalName} sculpted metallic wave sphere logo`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain object-center"
                    style={{ clipPath: 'inset(14% 0% 14% 0%)', transform: 'scale(1.14)' }}
                  />
                </div>
              </div>
            </ChoreographedBlock>

            {/* Right: Company introduction */}
            <div className="lg:col-span-7">
              <ChoreographedBlock variant="strata-up">
                <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#171411]">
                  About Us
                </h2>
                <div className="brass-rule mt-5 h-px w-24" aria-hidden="true" />
              </ChoreographedBlock>

              <ChoreographedBlock variant="strata-up" delayMs={90}>
                <p className="mt-7 max-w-[60ch] text-[17px] leading-[1.78] text-[#3A3128] sm:text-[18px]">
                  {COMPANY.about}
                </p>
              </ChoreographedBlock>

              <ChoreographedBlock
                variant="aperture"
                delayMs={160}
                className="mt-10 grid grid-cols-1 gap-6 border-t border-[#171411]/12 pt-8 sm:grid-cols-2 sm:gap-8"
              >
                <div>
                  <div className="text-[13px] font-medium text-[#595147]">Core Focus</div>
                  <div className="mt-2 font-display text-[17px] font-medium leading-snug text-[#171411]">
                    Intelligent Software · Automation Systems · Enterprise Platforms
                  </div>
                </div>

                <div>
                  <div className="text-[13px] font-medium text-[#595147]">Registered Office</div>
                  <div className="mt-2 flex items-start gap-2 text-[15px] leading-relaxed text-[#171411]">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C88816]" aria-hidden="true" />
                    <span>{COMPANY.address}</span>
                  </div>
                </div>
              </ChoreographedBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Curved horizon wave transition from About Us into Obsidian Vision & Mission */}
      <div className="relative -mb-px bg-[#F2F1EE]" aria-hidden="true">
        <svg viewBox="0 0 1440 64" fill="none" className="block h-[36px] w-full sm:h-[52px] lg:h-[64px]" preserveAspectRatio="none">
          <path d="M0 32C320 68 560 4 900 28C1140 44 1320 18 1440 8V64H0V32Z" fill="#14110E" />
          <path
            d="M0 32C320 68 560 4 900 28C1140 44 1320 18 1440 8"
            stroke="#E9B12A"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 3. VISION & MISSION — Third Section, Distinct Headings, Shutter + Staggered Strata */}
      <section
        id="vision-mission"
        className="relative scroll-mt-[68px] overflow-hidden bg-[#14110E] py-24 text-[#F5F2EC] sm:py-28 lg:py-32"
      >
        {/* Subtle living warm obsidian-gold atmospheric drift */}
        <div
          aria-hidden="true"
          className="vision-aurora pointer-events-none absolute -right-24 top-10 h-[440px] w-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(233,177,42,0.16) 0%, rgba(200,136,22,0.05) 48%, rgba(20,17,14,0) 74%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          {/* Distinct heading: Our Vision */}
          <div className="grid grid-cols-1 gap-8 pb-20 lg:grid-cols-12 lg:gap-12 lg:pb-24">
            <ChoreographedBlock variant="slide-left" className="lg:col-span-4">
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] text-[#F5F2EC]">
                Our Vision
              </h2>
              <div className="shimmer-line mt-5 h-px w-24 bg-[#E9B12A]/60" aria-hidden="true" />
            </ChoreographedBlock>

            <ChoreographedBlock variant="strata-up" delayMs={110} className="lg:col-span-8">
              <p className="font-display text-[clamp(1.45rem,2.6vw,2.25rem)] font-normal leading-[1.35] tracking-[-0.02em] text-[#FAF9F6]">
                {COMPANY.vision}
              </p>
            </ChoreographedBlock>
          </div>

          {/* Horizontal shutter wipe rule separating Vision and Mission */}
          <ChoreographedBlock variant="shutter-x" className="brass-rule-dark h-px w-full" />

          {/* Distinct heading: Our Mission */}
          <div className="grid grid-cols-1 gap-10 pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-24">
            <div className="lg:col-span-4">
              <ChoreographedBlock variant="slide-left" className="lg:sticky lg:top-28">
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] text-[#F5F2EC]">
                  Our Mission
                </h2>
                <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[#B6ACA0]">
                  Five guiding commitments behind every system we engineer.
                </p>
              </ChoreographedBlock>
            </div>

            <ol className="divide-y divide-white/12 border-t border-white/12 lg:col-span-8">
              {COMPANY.mission.map((item, idx) => (
                <li key={idx}>
                  <ChoreographedBlock
                    variant="strata-up"
                    delayMs={idx * 75}
                    className="group flex items-baseline gap-6 py-7 transition-colors sm:gap-10 sm:py-8"
                  >
                    <span className="font-mono text-[14px] font-medium tabular-nums text-[#E9B12A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[16px] leading-[1.68] text-[#F5F2EC]/92 transition-colors group-hover:text-[#FFFFFF] sm:text-[18px]">
                      {item}
                    </p>
                  </ChoreographedBlock>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Geometric stepped architectural ridge divider from Obsidian Vision into Alabaster Our Works */}
      <div className="relative -mb-px bg-[#14110E]" aria-hidden="true">
        <svg viewBox="0 0 1440 58" fill="none" className="block h-[30px] w-full sm:h-[44px] lg:h-[58px]" preserveAspectRatio="none">
          <path d="M0 12L420 42L720 18L1060 46L1440 8V58H0V12Z" fill="#F2F1EE" />
          <path
            d="M0 12L420 42L720 18L1060 46L1440 8"
            stroke="#E9B12A"
            strokeOpacity="0.48"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* 3. OUR WORKS — Minimal Homepage Showcase (deep modules live on dedicated subpages) */}
      <section id="works" className="relative scroll-mt-[68px] overflow-hidden bg-[#F2F1EE] py-24 text-[#171411] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <ChoreographedBlock
            variant="strata-up"
            className="flex flex-col justify-between gap-6 pb-14 sm:flex-row sm:items-end lg:pb-18"
          >
            <div>
              <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#171411]">
                Our Works
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-[1.65] text-[#595147]">
              Three in-house enterprise platforms engineered by Hivecrest Technologies. Select any platform to explore its full capabilities.
            </p>
          </ChoreographedBlock>

          <div className="hairline-sheen h-px w-full bg-[#171411]/12" aria-hidden="true" />
          <div className="divide-y divide-[#171411]/12 border-b border-[#171411]/12">
            {IN_HOUSE_PLATFORMS.map((platform, idx) => (
              <ChoreographedBlock key={platform.id} variant="aperture" delayMs={idx * 90}>
                <a
                  href={platform.slug}
                  onClick={(e) => handleLink(e, platform.slug)}
                  className="group grid grid-cols-1 items-center gap-8 py-12 transition-colors duration-200 hover:bg-[#FAF9F6]/70 lg:grid-cols-12 lg:gap-10 lg:px-6 lg:py-14"
                >
                  {/* Number & text */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 text-[13px] font-medium text-[#595147]">
                      <span className="font-mono tabular-nums text-[#A56A10]">{platform.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>In-House Platform</span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(1.65rem,2.7vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.022em] text-[#171411] transition-colors group-hover:text-[#A56A10]">
                      {platform.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-[16px] font-medium leading-snug text-[#3A3128]">
                      {platform.tagline}
                    </p>

                    <p className="mt-3 max-w-xl text-[15px] leading-[1.66] text-[#595147]">
                      {platform.summary}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#171411] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#A56A10]">
                      <span>Explore platform</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Architectural schematic visual */}
                  <div className="lg:col-span-5">
                    <div className="aspect-[2/1] w-full overflow-hidden rounded-sm border border-[#171411]/10 bg-[#FAF9F6] p-4 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <PlatformSchematic id={platform.id} />
                    </div>
                  </div>
                </a>
              </ChoreographedBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Curved horizon wave transition from Our Works into Warm Bronze-Charcoal Founder Stage */}
      <div className="relative -mb-px bg-[#F2F1EE]" aria-hidden="true">
        <svg viewBox="0 0 1440 72" fill="none" className="block h-[38px] w-full sm:h-[56px] lg:h-[72px]" preserveAspectRatio="none">
          <path d="M0 16C300 68 620 4 980 42C1190 64 1340 34 1440 12V72H0V16Z" fill="#1B1713" />
          <path
            d="M0 16C300 68 620 4 980 42C1190 64 1340 34 1440 12"
            stroke="#E9B12A"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 4. A MESSAGE FROM THE FOUNDER — Minimal Editorial Split with Large Left Feature Portrait */}
      <section
        id="founder"
        ref={founderRef}
        data-visible={founderVisible ? 'true' : 'false'}
        className="founder-section relative scroll-mt-[68px] overflow-hidden bg-[#1B1713] py-24 text-[#F5F2EC] sm:py-28 lg:py-36"
      >
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
          <LivingWaveCanvas tone="dark" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Feature portrait image (large, uncropped studio photograph) + minimal caption */}
            <div className="flex flex-col items-center lg:col-span-5 lg:items-start">
              <div className="founder-portrait-reveal relative flex aspect-square w-full max-w-[290px] items-center justify-center sm:max-w-[340px] lg:max-w-[380px]">
                {/* Soft breathing warm bronze halo */}
                <div
                  aria-hidden="true"
                  className="founder-halo pointer-events-none absolute left-1/2 top-1/2 h-[108%] w-[108%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(233,177,42,0.22) 0%, rgba(200,136,22,0.08) 46%, rgba(27,23,19,0) 72%)',
                  }}
                />

                {/* Offset architectural brass arc (slow continuous orbital drift after landing) */}
                <svg
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                  className="founder-arc-reveal pointer-events-none absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)]"
                >
                  <g className="founder-orbit-live">
                    <circle
                      cx="210"
                      cy="210"
                      r="202"
                      fill="none"
                      stroke="#E9B12A"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                      strokeDasharray="195 115 85 115"
                    />
                    <circle
                      cx="210"
                      cy="8"
                      r="3.2"
                      fill="#E9B12A"
                      fillOpacity="0.88"
                    />
                  </g>
                </svg>

                {/* Feature photograph */}
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#241E18] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
                  <img
                    src={COMPANY.founder.portraitSrc}
                    alt={`${COMPANY.founder.name}, ${COMPANY.founder.role}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="founder-caption-reveal mt-8 text-center lg:pl-2 lg:text-left">
                <div className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#FAF9F6]">
                  {COMPANY.founder.name}
                </div>
                <div className="mt-1 text-[14px] text-[#E9B12A]">
                  {COMPANY.founder.role}
                </div>
              </div>
            </div>

            {/* Right: Minimal message stage with subtle vertical brass spine */}
            <div className="relative lg:col-span-7 lg:pl-12">
              <div
                aria-hidden="true"
                className="founder-spine pointer-events-none absolute bottom-2 left-0 top-2 hidden w-px bg-gradient-to-b from-[#E9B12A]/65 via-[#C88816]/30 to-white/5 lg:block"
              />

              <h2 className="founder-copy-step founder-copy-1 font-display text-[17px] font-medium tracking-[-0.01em] text-[#E9B12A]">
                {COMPANY.founder.heading}
              </h2>

              <blockquote className="founder-copy-step founder-copy-2 mt-5 max-w-[18ch] font-display text-[clamp(1.85rem,3.3vw,2.85rem)] font-semibold leading-[1.15] tracking-[-0.026em] text-[#FAF9F6]">
                {COMPANY.founder.quote}
              </blockquote>

              <p className="founder-copy-step founder-copy-3 mt-7 max-w-[54ch] text-[16px] leading-[1.78] text-[#D8D0C5] sm:text-[17px]">
                {COMPANY.founder.paragraphs[0]}
              </p>

              {/* Expandable full note (keeps homepage serene while preserving every word verbatim) */}
              <div
                id="founder-full-message"
                className="founder-accordion"
                data-open={founderExpanded ? 'true' : 'false'}
                aria-hidden={!founderExpanded}
              >
                <div>
                  <div className="space-y-5 pt-5">
                    {COMPANY.founder.paragraphs.slice(1).map((paragraph, i) => (
                      <p
                        key={i}
                        className="max-w-[54ch] text-[16px] leading-[1.78] text-[#CFC6B9] sm:text-[17px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="founder-copy-step founder-copy-4 mt-8">
                <button
                  type="button"
                  aria-expanded={founderExpanded}
                  aria-controls="founder-full-message"
                  onClick={() => setFounderExpanded((prev) => !prev)}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#E9B12A] transition-colors hover:text-[#F6D23B]"
                >
                  <span>{founderExpanded ? 'Show less' : 'Read full message'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      founderExpanded ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter-curve horizon wave transition from Founder into Warm Sand Collaborations */}
      <div className="relative -mb-px bg-[#1B1713]" aria-hidden="true">
        <svg viewBox="0 0 1440 62" fill="none" className="block h-[32px] w-full sm:h-[46px] lg:h-[62px]" preserveAspectRatio="none">
          <path d="M0 44C360 4 820 56 1440 16V62H0V44Z" fill="#E8E4DC" />
          <path
            d="M0 44C360 4 820 56 1440 16"
            stroke="#E9B12A"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 5. COLLABORATIONS — Titled strictly "Collaborations", Parallax Ribbon & Teaser to /collaborations */}
      <section ref={collabRef} className="relative overflow-hidden bg-[#E8E4DC] py-24 text-[#171411] sm:py-28 lg:py-32">
        {/* Subtle living geometric gold dot lattice drifting behind header */}
        <svg
          aria-hidden="true"
          className="collab-drift-dots pointer-events-none absolute right-0 top-0 h-[340px] w-[420px] opacity-35"
        >
          <defs>
            <pattern id="collab-dot-lattice" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#A56A10" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#collab-dot-lattice)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <ChoreographedBlock variant="slide-left" className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#171411]">
                {COLLABORATIONS.title}
              </h2>
              <p className="mt-4 font-display text-[clamp(1.2rem,2vw,1.5rem)] font-medium leading-snug text-[#3A3128]">
                {COLLABORATIONS.subtitle}
              </p>
              <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-[#595147] sm:text-[16px]">
                {COLLABORATIONS.intro}
              </p>
            </ChoreographedBlock>

            <ChoreographedBlock variant="slide-right" delayMs={100} className="flex flex-col items-start lg:col-span-5 lg:items-end">
              <p className="max-w-sm text-[14px] leading-relaxed text-[#595147] lg:text-right">
                {COLLABORATIONS.separationNote}
              </p>
              <a
                href="/collaborations"
                onClick={(e) => handleLink(e, '/collaborations')}
                className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#171411] px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#C88816] hover:text-[#171411]"
              >
                <span>Explore Collaborations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </ChoreographedBlock>
          </div>
        </div>

        {/* Continuous horizontal drifting domain ribbon + scroll-linked parallax track */}
        <div className="relative z-10 mt-16 overflow-hidden border-y border-[#171411]/12 bg-[#F2F1EE]/65 py-6">
          <div
            style={{ transform: `translate3d(${(0.5 - collabProgress) * 48}px, 0, 0)` }}
            className="will-change-transform"
          >
            <div className="animate-marquee-ribbon items-center">
              {[...domainNames, ...domainNames].map((domainName, i) => (
                <div key={`${domainName}-${i}`} className="flex items-center whitespace-nowrap">
                  <span className="font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium tracking-[-0.02em] text-[#171411]">
                    {domainName}
                  </span>
                  <span className="mx-8 text-[#C88816]" aria-hidden="true">
                    /
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural plinth hairline sheen transition into Recognition */}
      <div className="hairline-sheen h-px w-full bg-[#171411]/12" aria-hidden="true" />

      {/* 6. RECOGNITION — SINGLE DEDICATED SPOT (DPIIT & iTNT Hub never repeated elsewhere) */}
      <section
        aria-label="Recognition"
        className="relative bg-[#FFFFFF] py-16 text-[#171411] sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <ChoreographedBlock
            variant="plinth-settle"
            className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center"
          >
            <h2 className="font-display text-[17px] font-medium tracking-[-0.01em] text-[#595147] md:max-w-[180px]">
              Recognition
            </h2>
            <div className="grid w-full flex-1 grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 md:pl-12">
              <div className="flex items-center justify-start md:justify-center">
                <DpiitEmblem />
              </div>
              <div className="flex items-center justify-start sm:border-l sm:border-[#171411]/10 sm:pl-12 md:justify-center">
                <ItntEmblem />
              </div>
            </div>
          </ChoreographedBlock>
        </div>
      </section>

      {/* Center-dip architectural V-notch divider into Contact */}
      <div className="relative -mb-px bg-[#FFFFFF]" aria-hidden="true">
        <svg viewBox="0 0 1440 44" fill="none" className="block h-[24px] w-full sm:h-[34px] lg:h-[44px]" preserveAspectRatio="none">
          <path d="M0 10H640L720 38L800 10H1440V44H0V10Z" fill="#FAF9F6" />
          <path
            d="M0 10H640L720 38L800 10H1440"
            stroke="#C88816"
            strokeOpacity="0.34"
            strokeWidth="1.1"
          />
        </svg>
      </div>

      {/* 7. GET IN TOUCH — Visually distinct light band above the dark Obsidian Footer */}
      <ContactSection />
    </div>
  );
}
