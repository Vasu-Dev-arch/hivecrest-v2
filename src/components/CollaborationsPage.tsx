import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COLLABORATIONS } from '../data/hivecrest';
import { filterCollaborationProducts } from '../utils/site';
import { ChoreographedBlock } from './Choreography';
import { LivingWaveCanvas } from './LivingWaveCanvas';

interface CollaborationsPageProps {
  onNavigate: (href: string, sectionId?: string) => void;
}

export function CollaborationsPage({ onNavigate }: CollaborationsPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleProducts = useMemo(
    () => filterCollaborationProducts(selectedDomain),
    [selectedDomain]
  );

  const activeDomainLabel =
    selectedDomain === 'all'
      ? 'All Domains'
      : COLLABORATIONS.domains.find((d) => d.id === selectedDomain)?.name ?? 'All Domains';

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(href, sectionId);
  };

  return (
    <div className="animate-page-in">
      {/* Header Band */}
      <section className="relative overflow-hidden bg-[#14110E] pb-20 pt-12 text-[#F5F2EC] sm:pb-24 sm:pt-16">
        <div className="pointer-events-none absolute inset-0 opacity-35" aria-hidden="true">
          <LivingWaveCanvas tone="dark" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[#CFC6B9] transition-colors hover:text-[#F6D23B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <h1 className="mt-8 max-w-3xl font-display text-[clamp(2.35rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.028em] text-[#FAF9F6]">
            {COLLABORATIONS.title}
          </h1>

          <p className="mt-5 max-w-2xl font-display text-[clamp(1.2rem,2vw,1.6rem)] font-normal leading-snug text-[#E9B12A]">
            {COLLABORATIONS.subtitle}
          </p>

          <div className="mt-8 max-w-3xl space-y-3 border-t border-white/12 pt-6 text-[15px] leading-[1.7] text-[#CFC6B9]">
            <p>{COLLABORATIONS.intro}</p>
            <p className="text-[#FAF9F6]">{COLLABORATIONS.separationNote}</p>
          </div>
        </div>
      </section>

      {/* Catalog with Domain Filter Bar */}
      <section className="bg-[#F2F1EE] py-20 text-[#171411] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.022em] text-[#171411]">
                {COLLABORATIONS.portfolioHeading}
              </h2>
              <p className="mt-2 text-[14px] text-[#595147]">
                {COLLABORATIONS.partnerName}
              </p>
            </div>

            <div className="text-[14px] text-[#595147]" role="status" aria-live="polite">
              Showing <span className="font-mono font-medium tabular-nums text-[#171411]">{visibleProducts.length}</span>{' '}
              {visibleProducts.length === 1 ? 'product' : 'products'} in{' '}
              <span className="font-medium text-[#171411]">{activeDomainLabel}</span>
            </div>
          </div>

          {/* Interactive domain filter buttons */}
          <div
            role="tablist"
            aria-label="Filter collaboration products by domain"
            className="flex flex-wrap gap-2 border-y border-[#171411]/12 py-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === 'all'}
              onClick={() => setSelectedDomain('all')}
              className={`min-h-[40px] rounded-sm px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedDomain === 'all'
                  ? 'bg-[#171411] text-[#FAF9F6]'
                  : 'bg-[#E8E4DC] text-[#3A3128] hover:bg-[#DCD6CA]'
              }`}
            >
              All Domains
            </button>

            {COLLABORATIONS.domains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedDomain === domain.id
                    ? 'bg-[#171411] text-[#FAF9F6]'
                    : 'bg-[#E8E4DC] text-[#3A3128] hover:bg-[#DCD6CA]'
                }`}
              >
                {domain.name}
              </button>
            ))}
          </div>

          {/* Filtered product display */}
          {selectedDomain === 'all' ? (
            <div className="mt-14 space-y-16">
              {COLLABORATIONS.domains.map((domain, dIdx) => (
                <ChoreographedBlock key={domain.id} variant="strata-up" delayMs={Math.min(dIdx * 50, 180)}>
                  <div className="border-b border-[#171411]/12 pb-4">
                    <h3 className="font-display text-[clamp(1.4rem,2.3vw,1.85rem)] font-semibold tracking-[-0.02em] text-[#171411]">
                      {domain.name}
                    </h3>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {domain.products.map((product) => (
                      <article
                        key={product.name}
                        className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#171411]/10 bg-[#FAF9F6]"
                      >
                        {product.imageSrc ? (
                          <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-[#171411]/8 bg-[#FFFFFF]">
                            <img
                              src={product.imageSrc}
                              alt={`${product.name} — ${product.subtitle}`}
                              loading="lazy"
                              className="h-full w-full scale-[1.09] object-cover object-center transition-transform duration-300 group-hover:scale-[1.12]"
                            />
                          </div>
                        ) : (
                          <div className="relative flex aspect-[3/2] w-full flex-col items-center justify-center border-b border-[#171411]/8 bg-[#EFECE6] px-6 text-center">
                            <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]/80">
                              {product.name}
                            </span>
                            <span className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#A56A10]">
                              {product.domain}
                            </span>
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-7">
                          <h4 className="font-display text-xl font-semibold tracking-[-0.018em] text-[#171411]">
                            {product.name}
                          </h4>
                          <div className="mt-1.5 text-[14px] font-medium text-[#A56A10]">
                            {product.subtitle}
                          </div>
                          <p className="mt-4 text-[15px] leading-[1.68] text-[#595147]">
                            {product.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </ChoreographedBlock>
              ))}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <article
                  key={product.name}
                  className="group animate-page-in flex h-full flex-col overflow-hidden rounded-sm border border-[#171411]/10 bg-[#FAF9F6]"
                >
                  {product.imageSrc ? (
                    <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-[#171411]/8 bg-[#FFFFFF]">
                      <img
                        src={product.imageSrc}
                        alt={`${product.name} — ${product.subtitle}`}
                        loading="lazy"
                        className="h-full w-full scale-[1.09] object-cover object-center transition-transform duration-300 group-hover:scale-[1.12]"
                      />
                    </div>
                  ) : (
                    <div className="relative flex aspect-[3/2] w-full flex-col items-center justify-center border-b border-[#171411]/8 bg-[#EFECE6] px-6 text-center">
                      <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]/80">
                        {product.name}
                      </span>
                      <span className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#A56A10]">
                        {product.domain}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="text-[13px] font-medium text-[#595147]">{product.domain}</div>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.018em] text-[#171411]">
                      {product.name}
                    </h3>
                    <div className="mt-1.5 text-[14px] font-medium text-[#A56A10]">
                      {product.subtitle}
                    </div>
                    <p className="mt-4 text-[15px] leading-[1.68] text-[#595147]">
                      {product.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Inquiry CTA */}
          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#171411]/12 pt-12 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#171411]">
                Interested in a collaboration offering?
              </h3>
              <p className="mt-2 text-[15px] text-[#595147]">
                Contact Hivecrest Technologies to learn more about any product in the {COLLABORATIONS.partnerName} portfolio.
              </p>
            </div>
            <a
              href="/#contact"
              onClick={(e) => handleLink(e, '/', 'contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#171411] px-6 py-3 text-[14px] font-medium text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C88816] hover:text-[#171411]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
