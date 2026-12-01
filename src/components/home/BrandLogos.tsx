import React from 'react';

export interface BrandItem {
  id: string;
  name: string;
  /** Logo shown on light backgrounds. */
  lightLogo: string;
  /** Logo shown on dark backgrounds. */
  darkLogo: string;
  /** Natural pixel size, so the browser reserves space before the logo loads. */
  w: number;
  h: number;
  className?: string;
}

// Real client logos only.
export const BRANDS_LIST: BrandItem[] = [
  {
    id: 'gvfh',
    name: 'Green View Farm House',
    lightLogo: '/brands/green-view.png',
    darkLogo: '/brands/green-view-white.png',
    className: 'img-gv',
    w: 247,
    h: 185,
  },
  {
    id: 'mg',
    name: 'MG Apparel',
    lightLogo: '/brands/mg-apparel.png',
    darkLogo: '/brands/mg-apparel-white.png',
    className: 'img-mg',
    w: 947,
    h: 711,
  },
  {
    id: 'raiment',
    name: 'Raiment 61',
    lightLogo: '/brands/raiment61.png',
    darkLogo: '/brands/raiment61-white.png',
    className: 'img-raiment',
    w: 2000,
    h: 250,
  },
];

export const BrandMark: React.FC<{ brand: BrandItem }> = ({ brand }) => (
  <div className="brand-item" title={brand.name}>
    <img src={brand.lightLogo} alt={brand.name} className={`brand-logo logo-light ${brand.className || ''}`} width={brand.w} height={brand.h} loading="lazy" decoding="async" />
    <img src={brand.darkLogo} alt={brand.name} className={`brand-logo logo-dark ${brand.className || ''}`} width={brand.w} height={brand.h} loading="lazy" decoding="async" />
  </div>
);
