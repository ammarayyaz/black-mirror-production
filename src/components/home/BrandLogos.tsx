import React from 'react';

interface BrandItemProps {
  id: string;
  name: string;
  industry: string;
}

export const BRANDS_LIST: BrandItemProps[] = [
  { id: 'gvfh', name: 'GREEN VIEW FARMHOUSE', industry: 'Luxury Real Estate' },
  { id: 'kam', name: 'KAM GROUP &middot; KAM LOGISTICS', industry: 'Logistics & Manufacturing' },
  { id: 'mg', name: 'MG APPAREL LTD', industry: 'Eco Apparel & Denim' },
  { id: 'raiment', name: 'RAIMENT61', industry: 'Denim & Streetwear' },
  { id: 'verve', name: 'VERVE', industry: 'High-Fashion Editorial' },
  { id: 'lays', name: "LAY'S", industry: 'Commercial FMCG' },
  { id: 'zia', name: 'ZIA FOODS', industry: 'Culinary Cinema' },
  { id: 'volka', name: 'VOLKA FOODS', industry: 'Confectionery & FMCG' },
  { id: 'apex', name: 'APEX INDUSTRIAL DYNAMICS', industry: 'Aerospace Metallurgy' },
  { id: 'vanguard', name: 'VANGUARD ATELIER', industry: 'Textiles & Fashion' },
  { id: 'lumina', name: 'LUMINA TIMEPIECES', industry: 'Haute Horlogerie' },
];

export const BrandMark: React.FC<{ brand: BrandItemProps }> = ({ brand }) => {
  return (
    <div
      className="brand-item group flex flex-col items-center justify-center text-center px-6 py-4 cursor-default select-none"
      title={`${brand.name} — ${brand.industry}`}
    >
      <span
        className="font-display text-xs sm:text-sm font-bold tracking-widest text-zinc-300 group-hover:text-amber-500 transition-colors uppercase whitespace-nowrap"
        dangerouslySetInnerHTML={{ __html: brand.name }}
      />
      <span className="text-[10px] tracking-wider text-zinc-400 group-hover:text-zinc-300 mt-1 uppercase">
        {brand.industry}
      </span>
    </div>
  );
};
