import { SITE_ORIGIN, canonicalUrl, type AllowedPath } from './site';

export type PageMeta = {
  path: AllowedPath;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
};

const OG_IMAGE = `${SITE_ORIGIN}/images/og-seelenplan-buch-1200x630.jpg`;
const OG_IMAGE_ALT = 'Seelenplan-Buch von Sandra Hirsch';

export const PAGE_META: Record<AllowedPath, PageMeta> = {
  '/': {
    path: '/',
    title: 'Deutung deines Geburtsnamens zur Selbstreflexion – Sandra Hirsch',
    description:
      'Schriftliche Deutung deines Geburtsnamens zur Selbstreflexion. Als PDF per E-Mail binnen 24 Stunden. Mit Geld-zurück-Garantie.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
  '/admin/impressum': {
    path: '/admin/impressum',
    title: 'Impressum | Sandra Hirsch',
    description: 'Impressum von Metatron Media House LLP für sandrahirsch.online.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
  '/admin/datenschutz': {
    path: '/admin/datenschutz',
    title: 'Datenschutzerklärung | Sandra Hirsch',
    description: 'Datenschutzerklärung für sandrahirsch.online.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
  '/admin/agb': {
    path: '/admin/agb',
    title: 'AGB & Nutzungsbedingungen | Sandra Hirsch',
    description: 'Allgemeine Geschäftsbedingungen und Nutzungsbedingungen.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
  '/support': {
    path: '/support',
    title: 'Support | Sandra Hirsch',
    description: 'Support und Kontakt für Fragen zu deinem Seelenplan-Report.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
  '/partner': {
    path: '/partner',
    title: 'Partnerprogramm | Sandra Hirsch',
    description: 'Informationen zum Partnerprogramm für den Seelenplan-Report.',
    ogImage: OG_IMAGE,
    ogImageAlt: OG_IMAGE_ALT,
  },
};

export function metaForPath(pathname: string): PageMeta {
  const clean = (pathname.replace(/\/+$/, '') || '/') as AllowedPath;
  return PAGE_META[clean] ?? PAGE_META['/'];
}

export function canonicalForPath(pathname: string): string {
  return canonicalUrl(pathname);
}
