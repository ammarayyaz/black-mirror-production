import React from 'react';
import { BRANDS_LIST, BrandMark } from './BrandLogos';

export const BrandsMarquee: React.FC = () => {
  return (
    <section id="brands" className="brands-marquee-section" aria-label="Brands worked with">
      <div className="brands-marquee-header">
        <span className="brands-kicker">Selected Brands &amp; Collaborators</span>
      </div>
      <div className="brands-marquee-slider" aria-hidden="true">
        <div className="brands-marquee-track">
          {/* Sequence 1 */}
          {BRANDS_LIST.map((brand) => (
            <BrandMark key={`seq1-${brand.id}`} brand={brand} />
          ))}
          {/* Sequence 2 */}
          {BRANDS_LIST.map((brand) => (
            <BrandMark key={`seq2-${brand.id}`} brand={brand} />
          ))}
          {/* Sequence 3 */}
          {BRANDS_LIST.map((brand) => (
            <BrandMark key={`seq3-${brand.id}`} brand={brand} />
          ))}
          {/* Sequence 4 */}
          {BRANDS_LIST.map((brand) => (
            <BrandMark key={`seq4-${brand.id}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
};
