import { COLLABORATIONS, COMPANY, IN_HOUSE_PLATFORMS, type CollaborationProduct } from '../data/hivecrest';

export type AppRoute =
  | { view: 'home' }
  | { view: 'platform'; platformId: 'fleet-management-system' | 'service-desk' | 'hims' }
  | { view: 'collaborations' }
  | { view: 'privacy' }
  | { view: 'terms' }
  | { view: 'not-found' };

export function normalizePathname(rawPath: string): string {
  const withoutHash = rawPath.startsWith('#') ? rawPath.slice(1) : rawPath;
  const pathOnly = withoutHash.split('?')[0].split('#')[0] || '/';
  if (pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '') || '/';
}

export function resolveRoute(pathname: string): AppRoute {
  const normalized = normalizePathname(pathname);
  switch (normalized) {
    case '/':
      return { view: 'home' };
    case '/works/fleet-management-system':
      return { view: 'platform', platformId: 'fleet-management-system' };
    case '/works/service-desk':
      return { view: 'platform', platformId: 'service-desk' };
    case '/works/hims':
      return { view: 'platform', platformId: 'hims' };
    case '/collaborations':
      return { view: 'collaborations' };
    case '/privacy':
      return { view: 'privacy' };
    case '/terms':
      return { view: 'terms' };
    default:
      return { view: 'not-found' };
  }
}

export function getPageTitle(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return COMPANY.legalName;
    case 'platform': {
      const platform = IN_HOUSE_PLATFORMS.find((p) => p.id === route.platformId);
      return platform ? `${platform.title} · ${COMPANY.headerName}` : COMPANY.legalName;
    }
    case 'collaborations':
      return `Collaborations · ${COMPANY.headerName}`;
    case 'privacy':
      return `Privacy Policy · ${COMPANY.headerName}`;
    case 'terms':
      return `Terms of Use · ${COMPANY.headerName}`;
    case 'not-found':
      return `Page Not Found · ${COMPANY.headerName}`;
  }
}

export function filterCollaborationProducts(domainId: string): CollaborationProduct[] {
  if (domainId === 'all') {
    return COLLABORATIONS.domains.flatMap((domain) => domain.products);
  }
  const found = COLLABORATIONS.domains.find((domain) => domain.id === domainId);
  return found ? [...found.products] : [];
}

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }
  return errors;
}

export function buildInquiryMailto(values: ContactFormValues): string {
  const subject = `[${values.topic || 'General Inquiry'}] Message from ${values.name.trim()}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Topic: ${values.topic || 'General Inquiry'}`,
    '',
    values.message.trim(),
  ].join('\n');
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
