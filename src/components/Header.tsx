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
  { label: 'Vision', href: '/', sectionId: 'vision-mission' },
  { label: 'Our Works', href: '/', sectionId: 'works' },
  { label: 'Collaborations', href: '/collaborations', sectionId: undefined },
] as const;

export function Header({ route, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const isNavActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.href === '/collaborations') return route.view === 'collaborations';
    if (item.sectionId === 'works') return route.view === 'platform';
    if (item.label === 'Home') return route.view === 'home';
    return false;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href, sectionId);
  };

  return (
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
          <span className="flex h-8 w-8 shrink-0 items-center justify-center mix-blend-multiply">
            <img
              src={COMPANY.logoSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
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
            className="hidden items-center justify-center rounded-sm bg-[#171411] px-4 py-2 text-[13px] font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#C88816] hover:text-[#171411] whitespace-nowrap shrink-0 md:inline-flex"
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
          className="border-t border-[#171411]/10 bg-[#F2F1EE] px-5 pb-6 pt-3 md:hidden"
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
            className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#171411] px-5 py-3 text-[14px] font-medium text-[#FAF9F6] transition-colors hover:bg-[#C88816] hover:text-[#171411]"
          >
            Get in Touch
          </a>
        </nav>
      )}
    </header>
  );
}
