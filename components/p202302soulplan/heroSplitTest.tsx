import React from 'react';

export type HeroVariant = 'V5TitleSchluessel';

export const HERO_VARIANTS: HeroVariant[] = ['V5TitleSchluessel'];

export const HERO_TITLES_TEXT: Record<HeroVariant, string> = {
  V5TitleSchluessel: 'Dein persönlicher Seelenplan - für mehr Liebe, Freude und Erfüllung in deinem Leben',
};

export const HERO_TITLES_JSX: Record<HeroVariant, React.ReactNode> = {
  V5TitleSchluessel: (
    <>
      Dein persönlicher Seelenplan - für mehr{' '}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-pink-500 to-rose-500 italic">
        Liebe, Freude und Erfüllung
      </span>
      {' '}in deinem Leben
    </>
  ),
};

export function getInitialHeroVariant(): HeroVariant {
  return 'V5TitleSchluessel';
}

export function useHeroTitleSplitTest() {
  const variant: HeroVariant = 'V5TitleSchluessel';
  return {
    variant,
    titleNode: HERO_TITLES_JSX[variant],
    titleJsx: HERO_TITLES_JSX[variant],
    titleText: HERO_TITLES_TEXT[variant],
  };
}
