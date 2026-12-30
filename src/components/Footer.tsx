import { Mail, MapPin } from 'lucide-react';
import { COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';

interface FooterProps {
  onNavigate: (href: string, sectionId?: string) => void;
}

/**
 * High-contrast dark obsidian footer visually distinct from the Contact section above.
 */
export function Footer({ onNavigate }: FooterProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(href, sectionId);
  };

  return (
    <footer className="relative bg-[#0E0C0A] text-[#F5F2EC]">
      <div className="brass-rule-dark h-px w-full" aria-hidden="true" />

      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              className="inline-flex items-center gap-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EC] transition-colors hover:text-[#E9B12A]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F2EC] p-0.5">
                <img
                  src={COMPANY.markSrc}
                  alt=""
                  width={32}
                  height={32}
                  className="h-full w-full object-contain object-center"
                />
              </span>
              <span>{COMPANY.legalName}</span>
            </a>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#B6ACA0]">
              {COMPANY.tagline}
            </p>
            <div className="mt-6 space-y-2.5 text-[14px] text-[#CFC6B9]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B12A]" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E9B12A]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>

          {/* Platforms column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-[15px] font-semibold text-[#F5F2EC]">
              Our Works
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-[#B6ACA0]">
              {IN_HOUSE_PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.slug}
                    onClick={(e) => handleClick(e, platform.slug)}
                    className="transition-colors hover:text-[#F6D23B]"
                  >
                    {platform.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-[15px] font-semibold text-[#F5F2EC]">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-[#B6ACA0]">
              <li>
                <a href="/" onClick={(e) => handleClick(e, '/')} className="transition-colors hover:text-[#F6D23B]">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleClick(e, '/', 'about')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#vision-mission"
                  onClick={(e) => handleClick(e, '/', 'vision-mission')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  Vision
                </a>
              </li>
              <li>
                <a
                  href="/collaborations"
                  onClick={(e) => handleClick(e, '/collaborations')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  Collaborations
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleClick(e, '/', 'contact')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>

          {/* Legal column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-[15px] font-semibold text-[#F5F2EC]">
              Legal
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-[#B6ACA0]">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleClick(e, '/privacy')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handleClick(e, '/terms')}
                  className="transition-colors hover:text-[#F6D23B]"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-[#B6ACA0] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</p>
          <p>Kumarapalayam, Namakkal</p>
        </div>
      </div>
    </footer>
  );
}
