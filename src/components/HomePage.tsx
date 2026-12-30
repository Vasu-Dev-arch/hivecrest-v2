import { ArrowDownRight, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { COLLABORATIONS, COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';
import { ChoreographedBlock, useScrollProgress } from './Choreography';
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

      {/* 2. ABOUT US — Second Section: Company Story + Sculpted Brand Emblem */}
      <section
        id="about"
        className="relative scroll-mt-[68px] border-t border-[#171411]/10 bg-[#F2F1EE] py-24 text-[#171411] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Sculpted metallic wave sphere emblem (company logo) */}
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
                  <circle cx="200" cy="200" r="190" fill="none" stroke="#171411" strokeOpacity="0.09" strokeWidth="1" />
                  <circle
                    cx="200"
                    cy="200"
                    r="172"
                    fill="none"
                    stroke="#C88816"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    strokeDasharray="4 7"
                  />
                </svg>
                <div
                  className="mix-blend-multiply relative flex aspect-square w-[90%] items-center justify-center p-3"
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
        className="relative scroll-mt-[68px] bg-[#14110E] py-24 text-[#F5F2EC] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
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

      {/* 3. OUR WORKS — Minimal Homepage Showcase (deep modules live on dedicated subpages) */}
      <section id="works" className="relative scroll-mt-[68px] bg-[#F2F1EE] py-24 text-[#171411] sm:py-28 lg:py-32">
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

          <div className="divide-y divide-[#171411]/12 border-y border-[#171411]/12">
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

      {/* 4. A MESSAGE FROM THE FOUNDER — Mask-Rise Quote Stage on Warm Bronze-Charcoal */}
      <section className="relative overflow-hidden bg-[#1B1713] py-24 text-[#F5F2EC] sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
          <LivingWaveCanvas tone="dark" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <ChoreographedBlock variant="strata-up">
            <h2 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] font-medium tracking-[-0.02em] text-[#E9B12A]">
              {COMPANY.founder.heading}
            </h2>
          </ChoreographedBlock>

          <ChoreographedBlock variant="mask-quote" delayMs={100} className="mt-8">
            <blockquote className="max-w-4xl font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[1.16] tracking-[-0.026em] text-[#FAF9F6]">
              {COMPANY.founder.quote}
            </blockquote>
          </ChoreographedBlock>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/12 pt-10 lg:grid-cols-12 lg:gap-12">
            <ChoreographedBlock variant="strata-up" delayMs={140} className="space-y-5 lg:col-span-8">
              {COMPANY.founder.paragraphs.map((paragraph, i) => (
                <p key={i} className="max-w-[65ch] text-[15px] leading-[1.78] text-[#CFC6B9] sm:text-[16px]">
                  {paragraph}
                </p>
              ))}
            </ChoreographedBlock>

            <ChoreographedBlock variant="slide-right" delayMs={200} className="flex flex-col justify-end lg:col-span-4">
              <div className="border-t border-[#E9B12A]/45 pt-6">
                <div className="flex items-center gap-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[#1B1713] p-1 ring-1 ring-[#C88816]/40 sm:h-28 sm:w-28 md:h-32 md:w-32">
                    <img
                      src={COMPANY.founder.portraitSrc}
                      alt={`${COMPANY.founder.name}, ${COMPANY.founder.role}`}
                      className="h-full w-full rounded-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <div className="font-display text-xl font-semibold tracking-[-0.015em] text-[#FAF9F6]">
                      {COMPANY.founder.name}
                    </div>
                    <div className="mt-1 text-[14px] text-[#E9B12A]">
                      {COMPANY.founder.role}
                    </div>
                    <div className="mt-1 text-[14px] text-[#B6ACA0]">
                      {COMPANY.founder.org}
                    </div>
                  </div>
                </div>
              </div>
            </ChoreographedBlock>
          </div>
        </div>
      </section>

      {/* 5. COLLABORATIONS — Titled strictly "Collaborations", Parallax Ribbon & Teaser to /collaborations */}
      <section ref={collabRef} className="relative overflow-hidden bg-[#E8E4DC] py-24 text-[#171411] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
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
        <div className="mt-16 overflow-hidden border-y border-[#171411]/12 bg-[#F2F1EE]/65 py-6">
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

      {/* 6. RECOGNITION — SINGLE DEDICATED SPOT (DPIIT & iTNT Hub never repeated elsewhere) */}
      <section
        aria-label="Recognition"
        className="relative border-t border-[#171411]/10 bg-[#FFFFFF] py-16 text-[#171411] sm:py-20"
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

      {/* 7. GET IN TOUCH — Visually distinct light band above the dark Obsidian Footer */}
      <ContactSection />
    </div>
  );
}
