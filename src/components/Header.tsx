import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/hivecrest';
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
  const [activeSection, setActiveSection] = useState<HomeSection>('home');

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
  }, [route]);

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
    setMobileOpen(false);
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
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.href}
                onClick={(e) => handleLinkClick(e, item.href, item.sectionId)}
                data-active={isNavActive(item) ? 'true' : 'false'}
                className={`nav-underline text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isNavActive(item) ? 'text-[#171411]' : 'text-[#595147] hover:text-[#171411]'
                }`}
              >
                {item.label}
              </a>
            ))}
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
              {NAV_ITEMS.map((item) => (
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
              ))}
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
