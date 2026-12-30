import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CollaborationsPage } from './components/CollaborationsPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalPage } from './components/LegalPage';
import { PlatformPage } from './components/PlatformPage';
import { IN_HOUSE_PLATFORMS } from './data/hivecrest';
import { getPageTitle, normalizePathname, resolveRoute, type AppRoute } from './utils/site';

function readInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  const pathname = window.location.pathname;
  if (pathname !== '/' && pathname !== '') {
    return resolveRoute(pathname);
  }
  if (window.location.hash.startsWith('#/')) {
    return resolveRoute(window.location.hash);
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const rawHash = window.location.hash;
    if (!rawHash || rawHash.startsWith('#/')) return;
    const sectionId = decodeURIComponent(rawHash.slice(1));
    if (!sectionId) return;
    let timerId = 0;
    const rafId = window.requestAnimationFrame(() => {
      timerId = window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const handleNavigate = useCallback((href: string, sectionId?: string) => {
    const normalized = normalizePathname(href);
    const nextRoute = resolveRoute(normalized);
    const targetUrl = sectionId ? `${normalized === '/' ? '/' : normalized}#${sectionId}` : normalized;

    const currentNormalized = normalizePathname(window.location.pathname);
    if (currentNormalized !== normalized) {
      window.history.pushState({}, '', targetUrl);
      setRoute(nextRoute);
      if (sectionId) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 90);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      window.history.replaceState({}, '', targetUrl);
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.history.replaceState({}, '', normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const activePlatform =
    route.view === 'platform'
      ? IN_HOUSE_PLATFORMS.find((p) => p.id === route.platformId) ?? IN_HOUSE_PLATFORMS[0]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F1EE] text-[#171411]">
      <Header route={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route.view === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route.view === 'platform' && activePlatform && (
          <PlatformPage platform={activePlatform} onNavigate={handleNavigate} />
        )}
        {route.view === 'collaborations' && <CollaborationsPage onNavigate={handleNavigate} />}
        {route.view === 'privacy' && <LegalPage kind="privacy" onNavigate={handleNavigate} />}
        {route.view === 'terms' && <LegalPage kind="terms" onNavigate={handleNavigate} />}
        {route.view === 'not-found' && (
          <section className="animate-page-in flex min-h-[calc(100svh-240px)] items-center bg-[#F2F1EE] py-24 text-[#171411] sm:py-32">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
              <div className="max-w-xl">
                <div className="font-mono text-[14px] font-medium tabular-nums text-[#A56A10]">
                  404
                </div>
                <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#171411]">
                  Page not found
                </h1>
                <p className="mt-5 text-[16px] leading-[1.7] text-[#595147]">
                  The address you requested does not match any page on the Hivecrest Technologies website.
                </p>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('/');
                  }}
                  className="mt-9 inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#14110E] px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#C88816] hover:text-[#14110E]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </a>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
