import React from 'react';

export interface BrandItem {
  id: string;
  name: string;
  type: 'svg' | 'image';
  lightLogo?: string;
  darkLogo?: string;
  className?: string;
  component?: React.ReactNode;
}

// Bespoke Vector Brand Logos for Black Mirror Production Clients
const GvfhLogo: React.FC = () => (
  <svg className="brand-logo brand-svg" viewBox="0 0 190 38" fill="currentColor" aria-label="Green View Farmhouse">
    <g transform="translate(4, 3)">
      <polygon points="16,2 31,13 1,13" fill="currentColor" opacity="0.9" />
      <rect x="5" y="15" width="3" height="15" rx="0.5" fill="currentColor" />
      <rect x="11" y="15" width="2.5" height="15" rx="0.5" fill="currentColor" opacity="0.8" />
      <rect x="18.5" y="15" width="2.5" height="15" rx="0.5" fill="currentColor" opacity="0.8" />
      <rect x="24" y="15" width="3" height="15" rx="0.5" fill="currentColor" />
      <rect x="1" y="30" width="30" height="2" rx="0.5" fill="currentColor" />
      <circle cx="16" cy="9" r="1.5" fill="var(--bg-main, #141417)" />
    </g>
    <text x="44" y="18" fontFamily="Syne, sans-serif" fontSize="11.5" fontWeight="700" letterSpacing="2.5" fill="currentColor">
      GREEN VIEW
    </text>
    <text x="45" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7" fontWeight="600" letterSpacing="3.5" fill="currentColor" opacity="0.75">
      FARMHOUSE
    </text>
  </svg>
);

const KamLogo: React.FC = () => (
  <svg className="brand-logo brand-svg" viewBox="0 0 185 38" fill="currentColor" aria-label="Kam Group Logistics">
    <g transform="translate(4, 4)">
      <polygon points="15,1 29,8.5 29,23.5 15,31 1,23.5 1,8.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10,8 L10,24" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M21,8 L11,16 L21,24" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="miter" />
    </g>
    <text x="44" y="18" fontFamily="Syne, sans-serif" fontSize="13" fontWeight="800" letterSpacing="2" fill="currentColor">
      KAM GROUP
    </text>
    <text x="45" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7" fontWeight="600" letterSpacing="2.8" fill="currentColor" opacity="0.75">
      KAM LOGISTICS
    </text>
  </svg>
);

const ApexLogo: React.FC = () => (
  <svg className="brand-logo brand-svg" viewBox="0 0 195 38" fill="currentColor" aria-label="Apex Industrial Dynamics">
    <g transform="translate(4, 4)">
      <polygon points="15,2 29,29 1,29" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="15,9 23,25 7,25" fill="currentColor" opacity="0.85" />
      <polygon points="15,15 19,23 11,23" fill="var(--bg-main, #141417)" />
    </g>
    <text x="43" y="18" fontFamily="Syne, sans-serif" fontSize="13.5" fontWeight="800" letterSpacing="3" fill="currentColor">
      APEX
    </text>
    <text x="44" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6.8" fontWeight="600" letterSpacing="2.2" fill="currentColor" opacity="0.75">
      INDUSTRIAL DYNAMICS
    </text>
  </svg>
);

const VanguardLogo: React.FC = () => (
  <svg className="brand-logo brand-svg" viewBox="0 0 185 38" fill="currentColor" aria-label="Vanguard Atelier">
    <g transform="translate(4, 4)">
      <path d="M2,4 L15,29 L28,4 L22,4 L15,21 L8,4 Z" fill="currentColor" />
      <circle cx="15" cy="7" r="1.8" fill="currentColor" />
    </g>
    <text x="42" y="18" fontFamily="Syne, sans-serif" fontSize="12" fontWeight="700" letterSpacing="3" fill="currentColor">
      VANGUARD
    </text>
    <text x="43" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7.5" fontWeight="500" letterSpacing="4.5" fill="currentColor" opacity="0.75">
      ATELIER
    </text>
  </svg>
);

const LuminaLogo: React.FC = () => (
  <svg className="brand-logo brand-svg" viewBox="0 0 190 38" fill="currentColor" aria-label="Lumina Timepieces">
    <g transform="translate(4, 4)">
      <circle cx="15" cy="15" r="14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="15" cy="15" r="10.5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" opacity="0.7" />
      <line x1="15" y1="3" x2="15" y2="7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="15" y1="23" x2="15" y2="27" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="3" y1="15" x2="7" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="23" y1="15" x2="27" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="15" cy="15" r="2.2" fill="currentColor" />
    </g>
    <text x="43" y="18" fontFamily="Syne, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="3.5" fill="currentColor">
      LUMINA
    </text>
    <text x="44" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7" fontWeight="600" letterSpacing="3" fill="currentColor" opacity="0.75">
      TIMEPIECES
    </text>
  </svg>
);

export const BRANDS_LIST: BrandItem[] = [
  {
    id: 'gvfh',
    name: 'Green View Farmhouse',
    type: 'svg',
    component: <GvfhLogo />,
  },
  {
    id: 'kam',
    name: 'KAM Group · KAM Logistics',
    type: 'svg',
    component: <KamLogo />,
  },
  {
    id: 'mg',
    name: 'MG Apparel Ltd',
    type: 'image',
    lightLogo: '/brands/mg-apparel.png',
    darkLogo: '/brands/mg-apparel-white.png',
    className: 'img-mg',
  },
  {
    id: 'raiment',
    name: 'Raiment 61',
    type: 'image',
    lightLogo: '/brands/raiment61.png',
    darkLogo: '/brands/raiment61-white.png',
    className: 'img-raiment',
  },
  {
    id: 'apex',
    name: 'Apex Industrial Dynamics',
    type: 'svg',
    component: <ApexLogo />,
  },
  {
    id: 'vanguard',
    name: 'Vanguard Atelier',
    type: 'svg',
    component: <VanguardLogo />,
  },
  {
    id: 'lumina',
    name: 'Lumina Timepieces',
    type: 'svg',
    component: <LuminaLogo />,
  },
];

export const BrandMark: React.FC<{ brand: BrandItem }> = ({ brand }) => {
  return (
    <div className="brand-item" title={brand.name}>
      {brand.type === 'svg' ? (
        brand.component
      ) : (
        <>
          <img
            src={brand.lightLogo}
            alt={brand.name}
            className={`brand-logo logo-light ${brand.className || ''}`}
            loading="lazy"
          />
          <img
            src={brand.darkLogo}
            alt={brand.name}
            className={`brand-logo logo-dark ${brand.className || ''}`}
            loading="lazy"
          />
        </>
      )}
    </div>
  );
};
