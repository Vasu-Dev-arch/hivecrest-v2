import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';
import type { AppRoute } from '../utils/site';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (href: string, sectionId?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '/', sectionId: undefined },
  { label: 'About Us', href: '/', sectionId: 'about' },
  { label: 'Vision', href: '/', sectionId: 'vision-mission' },
  { label: 'Our Works', href: '/', sectionId: 'works' },
  { label: 'Collaborations', href: '/collaborations', sectionId: undefined },
] as const;

type HomeSection = 'home' | 'about' | 'vision-mission' | 'works' | 'contact';

const SPY_SECTIONS: readonly Exclude<HomeSection, 'home'>[] = [
  'about',
  'vision-mission',
  'works',
  'contact',
];

export function Header({ route, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [worksMenuOpen, setWorksMenuOpen] = useState(false);
  const [mobileWorksOpen, setMobileWorksOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<HomeSection>('home');
  const closeTimerRef = useRef<number | null>(null);
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openWorksMenu = () => {
    cancelCloseTimer();
    setWorksMenuOpen(true);
  };

  const scheduleCloseWorksMenu = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setWorksMenuOpen(false);
      closeTimerRef.current = null;
    }, 140);
  };

  useEffect(() => {
    return () => cancelCloseTimer();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (route.view !== 'home') {
      setActiveSection('home');
      return;
    }

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + window.scrollY >= docHeight - 48) {
        setActiveSection('contact');
        return;
      }

      const threshold = 160;
      let current: HomeSection = 'home';
      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [route.view]);

  useEffect(() => {
    setMobileOpen(false);
    setWorksMenuOpen(false);
    setMobileWorksOpen(false);
  }, [route]);

  // Escape-key close for desktop works dropdown
  useEffect(() => {
    if (!worksMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWorksMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [worksMenuOpen]);

  // Escape-key close + body-scroll lock when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isNavActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.href === '/collaborations') return route.view === 'collaborations';
    if (item.sectionId === 'works') {
      return route.view === 'platform' || (route.view === 'home' && activeSection === 'works');
    }
    if (item.sectionId === 'about') {
      return route.view === 'home' && activeSection === 'about';
    }
    if (item.sectionId === 'vision-mission') {
      return route.view === 'home' && activeSection === 'vision-mission';
    }
    if (item.label === 'Home') {
      return route.view === 'home' && activeSection === 'home';
    }
    return false;
  };

  const isContactActive = route.view === 'home' && activeSection === 'contact';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    cancelCloseTimer();
    setWorksMenuOpen(false);
    setMobileOpen(false);
    setMobileWorksOpen(false);
    onNavigate(href, sectionId);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-b border-[#171411]/12 bg-[#F2F1EE]'
            : 'border-b border-[#171411]/6 bg-[#F2F1EE]'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Brand mark + company name in ONE uniform font weight and style */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:rounded"
            aria-label="Hivecrest Technologies home"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center">
              <img
                src={COMPANY.markSrc}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain object-center"
              />
            </span>
            <span className="font-display text-[17px] font-semibold tracking-[-0.015em] text-[#171411] whitespace-nowrap shrink-0">
              {COMPANY.headerName}
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              if (item.sectionId === 'works') {
                const active = isNavActive(item);
                return (
                  <div
                    key={item.label}
                    ref={dropdownWrapperRef}
                    className="relative"
                    onMouseEnter={openWorksMenu}
                    onMouseLeave={scheduleCloseWorksMenu}
                    onFocus={openWorksMenu}
                    onBlur={(e) => {
                      if (!dropdownWrapperRef.current?.contains(e.relatedTarget as Node | null)) {
                        setWorksMenuOpen(false);
                      }
                    }}
                  >
                    <a
                      href="/#works"
                      onClick={(e) => handleLinkClick(e, '/', 'works')}
                      aria-haspopup="true"
                      aria-expanded={worksMenuOpen}
                      data-active={active || worksMenuOpen ? 'true' : 'false'}
                      className={`nav-underline inline-flex items-center gap-1.5 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        active || worksMenuOpen ? 'text-[#171411]' : 'text-[#595147] hover:text-[#171411]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          worksMenuOpen ? 'rotate-180 text-[#C88816]' : 'rotate-0 opacity-75'
                        }`}
                        aria-hidden="true"
                      />
                    </a>

                    {/* Hover dropdown showing the 3 in-house works */}
                    <div
                      role="menu"
                      aria-label="Our Works platforms"
                      data-open={worksMenuOpen ? 'true' : 'false'}
                      className="works-dropdown absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-sm border border-[#171411]/12 bg-[#FAF9F6] shadow-[0_24px_56px_-18px_rgba(20,17,14,0.28)]">
                        <div
                          className="h-[2px] w-full bg-gradient-to-r from-[#F6D23B] via-[#C88816] to-transparent"
                          aria-hidden="true"
                        />
                        <div className="divide-y divide-[#171411]/8 py-1">
                          {IN_HOUSE_PLATFORMS.map((platform) => {
                            const isCurrent =
                              route.view === 'platform' && route.platformId === platform.id;
                            return (
                              <a
                                key={platform.id}
                                role="menuitem"
                                href={platform.slug}
                                onClick={(e) => handleLinkClick(e, platform.slug)}
                                className={`group flex items-start gap-3.5 px-5 py-4 transition-colors duration-150 ${
                                  isCurrent ? 'bg-[#F2F1EE]' : 'hover:bg-[#F2F1EE]'
                                }`}
                              >
                                <span className="mt-0.5 font-mono text-[12px] font-medium tabular-nums text-[#A56A10]">
                                  {platform.index}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] transition-colors ${
                                      isCurrent
                                        ? 'text-[#A56A10]'
                                        : 'text-[#171411] group-hover:text-[#A56A10]'
                                    }`}
                                  >
                                    {platform.title}
                                  </div>
                                  <div className="mt-1 line-clamp-1 text-[12.5px] leading-snug text-[#595147]">
                                    {platform.tagline}
                                  </div>
                                </div>
                                <ArrowUpRight
                                  className="mt-1 h-4 w-4 shrink-0 text-[#C88816] opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                  aria-hidden="true"
                                />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.sectionId ? `/#${item.sectionId}` : item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.sectionId)}
                  data-active={isNavActive(item) ? 'true' : 'false'}
                  className={`nav-underline py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isNavActive(item) ? 'text-[#171411]' : 'text-[#595147] hover:text-[#171411]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + menu trigger (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/', 'contact')}
              data-active={isContactActive ? 'true' : 'false'}
              className={`hidden items-center justify-center rounded-sm px-4 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 md:inline-flex ${
                isContactActive
                  ? 'bg-[#C88816] text-[#171411]'
                  : 'bg-[#171411] text-[#FAF9F6] hover:bg-[#C88816] hover:text-[#171411]'
              }`}
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#171411]/12 text-[#171411] transition-colors hover:bg-[#E8E4DC] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="relative z-50 border-t border-[#171411]/10 bg-[#F2F1EE] px-5 pb-6 pt-3 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#171411]/8">
              {NAV_ITEMS.map((item) => {
                if (item.sectionId === 'works') {
                  return (
                    <div key={item.label} className="py-1">
                      <div className="flex min-h-[48px] items-center justify-between gap-2">
                        <a
                          href="/#works"
                          onClick={(e) => handleLinkClick(e, '/', 'works')}
                          className="flex flex-1 items-center gap-3 text-[16px] font-medium text-[#171411] transition-colors hover:text-[#C88816]"
                        >
                          <span>{item.label}</span>
                          {isNavActive(item) && (
                            <span className="h-px w-6 bg-[#C88816]" aria-hidden="true" />
                          )}
                        </a>
                        <button
                          type="button"
                          onClick={() => setMobileWorksOpen((prev) => !prev)}
                          aria-label={mobileWorksOpen ? 'Collapse works list' : 'Expand works list'}
                          aria-expanded={mobileWorksOpen}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#595147] hover:bg-[#E8E4DC] hover:text-[#171411]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileWorksOpen ? 'rotate-180 text-[#C88816]' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </div>

                      {mobileWorksOpen && (
                        <div className="mb-2 ml-1 space-y-1 border-l border-[#C88816]/40 pl-4">
                          {IN_HOUSE_PLATFORMS.map((platform) => (
                            <a
                              key={platform.id}
                              href={platform.slug}
                              onClick={(e) => handleLinkClick(e, platform.slug)}
                              className="flex min-h-[44px] items-center justify-between gap-3 py-1.5 text-[14px] font-medium text-[#3A3128] transition-colors hover:text-[#A56A10]"
                            >
                              <span>{platform.title}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C88816]" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.sectionId ? `/#${item.sectionId}` : item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.sectionId)}
                    className="flex min-h-[48px] items-center justify-between text-[16px] font-medium text-[#171411] transition-colors hover:text-[#C88816]"
                  >
                    <span>{item.label}</span>
                    {isNavActive(item) && (
                      <span className="h-px w-6 bg-[#C88816]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/', 'contact')}
              className={`mt-5 flex min-h-[48px] w-full items-center justify-center rounded-sm px-5 py-3 text-[14px] font-medium transition-colors ${
                isContactActive
                  ? 'bg-[#C88816] text-[#171411]'
                  : 'bg-[#171411] text-[#FAF9F6] hover:bg-[#C88816] hover:text-[#171411]'
              }`}
            >
              Get in Touch
            </a>
          </nav>
        )}
      </header>

      {/* Clickable translucent dark backdrop behind open mobile menu */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-[68px] z-40 bg-[#0E0C0A]/45 md:hidden"
        />
      )}
    </>
  );
}
