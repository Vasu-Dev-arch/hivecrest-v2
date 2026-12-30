import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IN_HOUSE_PLATFORMS, type InHousePlatform } from '../data/hivecrest';
import { ChoreographedBlock } from './Choreography';
import { LivingWaveCanvas } from './LivingWaveCanvas';
import { PlatformSchematic } from './PlatformSchematics';

interface PlatformPageProps {
  platform: InHousePlatform;
  onNavigate: (href: string, sectionId?: string) => void;
}

export function PlatformPage({ platform, onNavigate }: PlatformPageProps) {
  const currentIdx = IN_HOUSE_PLATFORMS.findIndex((p) => p.id === platform.id);
  const nextPlatform = IN_HOUSE_PLATFORMS[(currentIdx + 1) % IN_HOUSE_PLATFORMS.length];
  const prevPlatform =
    IN_HOUSE_PLATFORMS[(currentIdx - 1 + IN_HOUSE_PLATFORMS.length) % IN_HOUSE_PLATFORMS.length];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(href, sectionId);
  };

  return (
    <div key={platform.id} className="animate-page-in">
      {/* Platform Hero — Obsidian Architectural Band */}
      <section className="relative overflow-hidden bg-[#14110E] pb-20 pt-12 text-[#F5F2EC] sm:pb-24 sm:pt-16 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
          <LivingWaveCanvas tone="dark" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <a
            href="/#works"
            onClick={(e) => handleLink(e, '/', 'works')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#CFC6B9] transition-colors hover:text-[#F6D23B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Our Works</span>
          </a>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[13px] font-medium text-[#CFC6B9]">
                <span className="font-mono tabular-nums text-[#E9B12A]">{platform.index}</span>
                <span aria-hidden="true">·</span>
                <span>In-House Platform</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#FAF9F6]">
                {platform.title}
              </h1>

              <p className="mt-5 max-w-2xl font-display text-[clamp(1.2rem,2vw,1.6rem)] font-normal leading-snug text-[#E9B12A]">
                {platform.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="/#contact"
                  onClick={(e) => handleLink(e, '/', 'contact')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#E9B12A] px-6 py-3 text-[14px] font-semibold text-[#14110E] transition-colors hover:bg-[#F6D23B]"
                >
                  <span>Discuss This Platform</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#modules"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[#F5F2EC] underline decoration-[#E9B12A]/60 underline-offset-4 transition-colors hover:text-[#F6D23B]"
                >
                  View {platform.modules.length} Modules
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[2/1] w-full rounded-sm border border-white/12 bg-[#FAF9F6] p-5">
                <PlatformSchematic id={platform.id} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bg-[#FAF9F6] py-20 text-[#171411] sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <ChoreographedBlock variant="slide-left" className="lg:col-span-4">
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-semibold tracking-[-0.022em] text-[#171411]">
                Overview
              </h2>
              <div className="brass-rule mt-5 h-px w-20" aria-hidden="true" />
            </ChoreographedBlock>

            <ChoreographedBlock variant="strata-up" delayMs={80} className="space-y-5 lg:col-span-8">
              {platform.overview.map((paragraph, i) => (
                <p key={i} className="max-w-[66ch] text-[16px] leading-[1.75] text-[#3A3128]">
                  {paragraph}
                </p>
              ))}
            </ChoreographedBlock>
          </div>
        </div>
      </section>

      {/* Key Modules & Capabilities — Sticky Index + Full Open Breakdown */}
      <section id="modules" className="border-t border-[#171411]/10 bg-[#F2F1EE] py-20 text-[#171411] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Sticky chapter rail */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-semibold leading-tight tracking-[-0.022em] text-[#171411]">
                  Key Modules &amp; Capabilities
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#595147]">
                  <span className="font-mono tabular-nums text-[#171411]">{platform.modules.length}</span> integrated modules included in {platform.title}.
                </p>

                <nav aria-label="Platform modules" className="mt-8 hidden border-t border-[#171411]/10 lg:block">
                  <ul className="divide-y divide-[#171411]/8">
                    {platform.modules.map((mod) => (
                      <li key={mod.number}>
                        <a
                          href={`#module-${mod.number}`}
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(`module-${mod.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="flex items-baseline gap-3 py-2.5 text-[14px] text-[#595147] transition-colors hover:text-[#A56A10]"
                        >
                          <span className="font-mono text-[12px] tabular-nums text-[#A56A10]">{mod.number}</span>
                          <span>{mod.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Full module ledger */}
            <div className="divide-y divide-[#171411]/12 border-y border-[#171411]/12 lg:col-span-8">
              {platform.modules.map((mod, idx) => (
                <article
                  key={mod.number}
                  id={`module-${mod.number}`}
                  className="scroll-mt-24 py-9 sm:py-10"
                >
                  <ChoreographedBlock variant="strata-up" delayMs={Math.min(idx * 40, 160)}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[14px] font-medium tabular-nums text-[#A56A10]">
                        {mod.number}
                      </span>
                      <h3 className="font-display text-[clamp(1.3rem,2vw,1.65rem)] font-semibold tracking-[-0.02em] text-[#171411]">
                        {mod.title}
                      </h3>
                    </div>
                    <ul className="mt-5 grid grid-cols-1 gap-3 pl-0 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3 sm:pl-9">
                      {mod.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#3A3128]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#C88816]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </ChoreographedBlock>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Value Band */}
      <section className="bg-[#1B1713] py-20 text-[#F5F2EC] sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <ChoreographedBlock variant="slide-left" className="lg:col-span-4">
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-[-0.022em] text-[#FAF9F6]">
                Business Value
              </h2>
              <div className="brass-rule-dark mt-5 h-px w-20" aria-hidden="true" />
            </ChoreographedBlock>

            <ul className="divide-y divide-white/12 border-y border-white/12 lg:col-span-8">
              {platform.businessValue.map((value, idx) => (
                <li key={idx}>
                  <ChoreographedBlock
                    variant="strata-up"
                    delayMs={idx * 55}
                    className="flex items-baseline gap-5 py-5"
                  >
                    <span className="font-mono text-[13px] tabular-nums text-[#E9B12A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[16px] leading-relaxed text-[#F5F2EC] sm:text-[17px]">
                      {value}
                    </span>
                  </ChoreographedBlock>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Platform Switcher */}
      <section className="bg-[#E8E4DC] py-16 text-[#171411] sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <a
              href={prevPlatform.slug}
              onClick={(e) => handleLink(e, prevPlatform.slug)}
              className="group flex flex-col justify-between rounded-sm border border-[#171411]/12 bg-[#FAF9F6] p-7 transition-colors hover:border-[#C88816]"
            >
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#595147]">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                <span>Previous Platform</span>
              </span>
              <span className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#171411] group-hover:text-[#A56A10] sm:text-2xl">
                {prevPlatform.title}
              </span>
            </a>

            <a
              href={nextPlatform.slug}
              onClick={(e) => handleLink(e, nextPlatform.slug)}
              className="group flex flex-col justify-between rounded-sm border border-[#171411]/12 bg-[#FAF9F6] p-7 text-left transition-colors hover:border-[#C88816] sm:text-right"
            >
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#595147] sm:justify-end">
                <span>Next Platform</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#171411] group-hover:text-[#A56A10] sm:text-2xl">
                {nextPlatform.title}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
