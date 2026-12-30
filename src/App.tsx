import { useCallback, useEffect, useState } from 'react';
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
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
