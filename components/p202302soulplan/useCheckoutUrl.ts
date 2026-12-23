import { useState, useEffect, useMemo } from 'react';
import { getSplitTestVersion } from './splitTest';
import { getInitialHeroVariant } from './heroSplitTest';

export function applyInboundCheckoutParams(targetParams: URLSearchParams, search: string): void {
  const searchParams = new URLSearchParams(search);
  searchParams.forEach((value, key) => {
    if (key !== 'voucher' && key.toLowerCase() !== 'christmaspausenow') {
      targetParams.set(key, value);
      if (key.toLowerCase() === 'gclid' || key.toLowerCase() === 'fbclid') {
        if (!targetParams.has('cid') || key.toLowerCase() === 'gclid') {
          targetParams.set('cid', value);
        }
      }
    }
  });

  const refParam = searchParams.get('ref');
  if (refParam) {
    targetParams.set('ds24tr', `c2607organic-${refParam}`);
  }
}

export function withInboundCheckoutParams(baseUrl: string, search: string): string {
  const url = new URL(baseUrl);
  applyInboundCheckoutParams(url.searchParams, search);
  return url.toString();
}

export function useCheckoutUrl(
  sectionName?: string,
  buttonText?: string,
  voucherOverride?: string,
  extraParams?: Record<string, string>,
  productIdOverride?: string
) {
  const [device, setDevice] = useState<'mbl' | 'tbl' | 'dsk'>('dsk');
  const [clientReady, setClientReady] = useState(false);
  const [clientSearch, setClientSearch] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setDevice('mbl');
      else if (width < 1024) setDevice('tbl');
      else setDevice('dsk');
    };
    handleResize();
    setClientSearch(window.location.search);
    setClientReady(true);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return useMemo(() => {
    const version = getSplitTestVersion();
    const productId = productIdOverride || '510260/220079';
    const activeVoucher = voucherOverride !== undefined ? voucherOverride : 'MINUS40';

    const targetParams = new URLSearchParams();
    if (activeVoucher) {
      targetParams.set('voucher', activeVoucher);
    }

    if (clientReady) {
      applyInboundCheckoutParams(targetParams, clientSearch);
    }

    if (extraParams) {
      Object.entries(extraParams).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          targetParams.set(key, val);
        }
      });
    }

    if (clientReady) {
      const heroVariant = getInitialHeroVariant();
      const trackingVersion = heroVariant || version;

      targetParams.set('sid1', device);
      targetParams.set('sid2', trackingVersion);

      const cleanSection = sectionName
        ? sectionName.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
        : 'button';

      let cleanButtonText = '';
      if (buttonText) {
        cleanButtonText = buttonText
          .trim()
          .toLowerCase()
          .replace(/ä/g, 'ae')
          .replace(/ö/g, 'oe')
          .replace(/ü/g, 'ue')
          .replace(/ß/g, 'ss')
          .replace(/€/g, '_euro')
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '');
      }

      targetParams.set('sid3', cleanSection);
      targetParams.set('sid4', cleanButtonText || 'click');
    }

    const qs = targetParams.toString();
    return `https://www.checkout-ds24.com/product/${productId}${qs ? `?${qs}` : ''}`;
  }, [sectionName, buttonText, device, voucherOverride, extraParams, productIdOverride, clientReady, clientSearch]);
}
