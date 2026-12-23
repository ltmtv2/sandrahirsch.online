import React from 'react';

function isSeelenplanPage(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path === '/seelenplan';
}

type SeelenplanAnonymQuoteProps = {
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  referrerPolicy?: React.ImgHTMLAttributes<HTMLImageElement>['referrerPolicy'];
};

export default function SeelenplanAnonymQuote({
  className = 'break-inside-avoid mb-6 w-full inline-block',
  imgClassName = 'w-full h-auto block',
  width,
  height,
  referrerPolicy,
}: SeelenplanAnonymQuoteProps) {
  if (!isSeelenplanPage()) return null;

  return (
    <div className={className}>
      <img
        loading="lazy"
        src="/images/seelenplan-reading-erfahrung-klientin.webp"
        alt="Erfahrung einer Klientin mit dem Seelenplan"
        className={imgClassName}
        width={width}
        height={height}
        referrerPolicy={referrerPolicy}
      />
    </div>
  );
}
