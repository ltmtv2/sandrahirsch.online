export const SITE_ORIGIN = 'https://sandrahirsch.online';

export const SITE_HOSTS = ['sandrahirsch.online', 'www.sandrahirsch.online'] as const;

export const ALLOWED_PATHS = [
  '/',
  '/admin/impressum',
  '/admin/datenschutz',
  '/admin/agb',
  '/support',
  '/partner',
] as const;

export type AllowedPath = (typeof ALLOWED_PATHS)[number];

export function canonicalUrl(pathname: string): string {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';
  return clean === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${clean}`;
}
