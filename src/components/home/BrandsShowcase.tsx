import React from 'react';
import { Briefcase } from 'lucide-react';

// Brand Vector Logos (Monochrome, High-Precision Marks)
export const GreenViewLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Green View Farmhouse Crest"
  >
    <title>Green View Farmhouse</title>
    {/* Architectural Diamond Estate Crest */}
    <path d="M20 3L36 19L20 35L4 19L20 3Z" stroke="currentColor" strokeWidth="1.25" strokeMiterlimit="10" />
    <path d="M20 6L33 19L20 32L7 19L20 6Z" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
    {/* Pavilion Gable Silhouette */}
    <path d="M13 22L20 14L27 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 14V26" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <path d="M15 26H25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    {/* Geometric Cypress / Pine Accent */}
    <path d="M17 19L20 16L23 19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="10" r="1.5" fill="currentColor" />
  </svg>
);

export const KamLogisticsLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="KAM Group Logistics Hexagon"
  >
    <title>KAM Group &amp; Logistics</title>
    {/* Isometric 3D Logistics Hexagon */}
    <path d="M20 4L34 12V28L20 36L6 28V12L20 4Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <path d="M20 4V20M34 12L20 20M6 12L20 20" stroke="currentColor" strokeWidth="0.75" strokeLinejoin="round" strokeOpacity="0.4" />
    <path d="M20 20V36" stroke="currentColor" strokeWidth="0.75" strokeLinejoin="round" strokeOpacity="0.4" />
    {/* Dynamic 'K' Chevron Logistics Vector */}
    <path d="M14 13V27M14 20L24 13M17 18L25 26" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="20" r="1.75" fill="currentColor" />
  </svg>
);

export const ApexDynamicsLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Apex Industrial Dynamics Delta"
  >
    <title>Apex Industrial Dynamics</title>
    {/* Supersonic Delta Interceptor Wing */}
    <path d="M20 4L34 32L20 25L6 32L20 4Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <path d="M20 9L29 27L20 23L11 27L20 9Z" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" strokeLinejoin="round" />
    <path d="M20 4V25" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    {/* Orbital Mach Flight Trajectory */}
    <ellipse cx="20" cy="20" rx="15" ry="5.5" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" strokeOpacity="0.6" transform="rotate(-15 20 20)" />
  </svg>
);

export const VanguardAtelierLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Vanguard Atelier Monogram"
  >
    <title>Vanguard Atelier</title>
    {/* Intertwined Couture V Monogram */}
    <path d="M8 9L20 31L32 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 9L20 22L27 9" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Diamond Needle Eyelet & Tailor Stitch */}
    <path d="M20 4L23 8L20 12L17 8L20 4Z" fill="currentColor" />
    <path d="M12 28H28" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" strokeOpacity="0.5" />
    <circle cx="20" cy="33" r="1.5" fill="currentColor" />
  </svg>
);

export const LuminaTimepiecesLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Lumina Timepieces Star Dial"
  >
    <title>Lumina Timepieces</title>
    {/* Outer Precision Dial Bezel */}
    <circle cx="20" cy="20" r="16.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" strokeDasharray="1.5 2" />
    {/* Horological Crosshair Indices */}
    <line x1="20" y1="3.5" x2="20" y2="7.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <line x1="20" y1="32.5" x2="20" y2="36.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <line x1="3.5" y1="20" x2="7.5" y2="20" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <line x1="32.5" y1="20" x2="36.5" y2="20" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    {/* Radiant 8-Point Escapement Star */}
    <path
      d="M20 10L22 17L29 19L22 21L20 28L18 21L11 19L18 17L20 10Z"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="20" r="1.75" fill="currentColor" />
  </svg>
);

export const KestrelAutomationLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Kestrel Automation Cybernetic Falcon"
  >
    <title>Kestrel Automation</title>
    {/* Angular Cybernetic Falcon Wings */}
    <path d="M5 14L14 11L20 17L26 11L35 14L28 23L20 33L12 23L5 14Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <path d="M10 16L16 14L20 18L24 14L30 16L25 22L20 28L15 22L10 16Z" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" strokeLinejoin="round" />
    {/* LiDAR Core Sensor & Antenna */}
    <circle cx="20" cy="18" r="1.75" fill="currentColor" />
    <path d="M20 7V12" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </svg>
);

interface BrandClient {
  id: string;
  name: string;
  displayTitle: string;
  displaySubtitle?: string;
  role: string;
  industry: string;
  Logo: React.FC<{ className?: string }>;
}

const CLIENT_BRANDS: BrandClient[] = [
  {
    id: 'gvfh',
    name: 'GREEN VIEW FARMHOUSE',
    displayTitle: 'GREEN VIEW',
    displaySubtitle: 'FARMHOUSE',
    role: 'Commercial DVC & Campaign',
    industry: 'Luxury Real Estate',
    Logo: GreenViewLogo,
  },
  {
    id: 'kam-industries',
    name: 'KAM GROUP &middot; KAM LOGISTICS',
    displayTitle: 'KAM GROUP',
    displaySubtitle: 'LOGISTICS',
    role: 'Corporate Brand Documentary',
    industry: 'Logistics & Manufacturing',
    Logo: KamLogisticsLogo,
  },
  {
    id: 'apex-aerospace',
    name: 'APEX INDUSTRIAL DYNAMICS',
    displayTitle: 'APEX',
    displaySubtitle: 'DYNAMICS',
    role: 'Production Cinematography',
    industry: 'Aerospace Metallurgy',
    Logo: ApexDynamicsLogo,
  },
  {
    id: 'vanguard-apparel',
    name: 'VANGUARD ATELIER',
    displayTitle: 'VANGUARD',
    displaySubtitle: 'ATELIER',
    role: 'Fashion & Textile Film',
    industry: 'Textiles & Apparel',
    Logo: VanguardAtelierLogo,
  },
  {
    id: 'lumina-jewels',
    name: 'LUMINA TIMEPIECES',
    displayTitle: 'LUMINA',
    displaySubtitle: 'TIMEPIECES',
    role: 'Macro Commercial Reel',
    industry: 'Haute Horlogerie',
    Logo: LuminaTimepiecesLogo,
  },
  {
    id: 'kestrel-robotics',
    name: 'KESTREL AUTOMATION',
    displayTitle: 'KESTREL',
    displaySubtitle: 'AUTOMATION',
    role: 'Explainer Video Series',
    industry: 'Autonomous Systems',
    Logo: KestrelAutomationLogo,
  },
];

export const BrandsShowcase: React.FC = () => {
  return (
    <div className="w-full space-y-8 sm:space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase mb-1.5">
            Client Roster &middot; Commercial Partners
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
            Trusted by Visionary Enterprises
          </h2>
        </div>
        <p className="text-[11px] font-normal text-zinc-500 uppercase tracking-wider max-w-xs">
          Delivering commercial campaigns and documentaries that command market attention.
        </p>
      </div>

      {/* Brands Grid with Monochromatic Precision */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {CLIENT_BRANDS.map((brand) => {
          const LogoComponent = brand.Logo;
          return (
            <div
              key={brand.id}
              data-brand-item="true"
              data-testid="brand-mark"
              className="p-3.5 border border-zinc-800 bg-zinc-950 flex flex-col justify-between items-center text-center h-28 sm:h-30 grayscale opacity-85 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:border-zinc-500 hover:bg-zinc-900/40 group"
            >
              <div className="h-full w-full flex flex-col items-center justify-center gap-1.5">
                <LogoComponent className="h-6 w-6 text-zinc-400 group-hover:text-white transition-colors duration-200" />
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] text-zinc-300 group-hover:text-white transition-colors duration-200 uppercase leading-none">
                    {brand.displayTitle}
                  </span>
                  {brand.displaySubtitle && (
                    <span className="text-[8px] font-medium tracking-[0.15em] text-zinc-500 group-hover:text-zinc-400 transition-colors duration-200 uppercase mt-0.5 leading-none">
                      {brand.displaySubtitle}
                    </span>
                  )}
                </div>
              </div>
              <div className="w-full pt-1.5 border-t border-zinc-900 text-[10px] font-normal text-zinc-500 truncate group-hover:text-zinc-400">
                {brand.industry}
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Bar Banner */}
      <div className="py-3 px-4 sm:px-5 border border-zinc-900 bg-black flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-normal text-zinc-400">
        <div className="flex items-center gap-2 text-zinc-300">
          <Briefcase className="w-3.5 h-3.5 text-zinc-400" />
          <span>Now Accepting Q1 / Q2 Production Commissions</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[10px] text-zinc-500">
          <span>Broadcast Ready</span>
          <span>&middot;</span>
          <span>Global Distribution Licensing</span>
          <span>&middot;</span>
          <span>Fast-Track Deliverables</span>
        </div>
      </div>
    </div>
  );
};

export const BrandsSection = BrandsShowcase;
