export const GTM_CONTAINER_ID = 'GTM-K9FDRLT';

export function normalizePath(pathname: string): string {
  return pathname.toLowerCase().replace(/\/+$/, '') || '/';
}

/** Homepage "/" on sandrahirsch.online. */
export function isStartseitePath(pathname: string): boolean {
  const clean = normalizePath(pathname);
  return clean === '/' || clean === '/index.html' || clean === '/index.php';
}

/** Production hosts for sandrahirsch.online. */
export function isProductionHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === 'sandrahirsch.online' || host === 'www.sandrahirsch.online';
}

export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}
