import React from 'react';
import { BRANDS_LIST, BrandMark } from './BrandLogos';

/** Client logos, each shown once in a centred row (no repeating loop). */
export const BrandsMarquee: React.FC = () => (
  <section id="brands" className="brands-marquee-section" aria-labelledby="brands-title">
    <div className="brands-marquee-header">
      <h2 className="brands-kicker" id="brands-title">Brands We've Worked With</h2>
    </div>
    <ul className="brands-static-row">
      {BRANDS_LIST.map((brand, i) => (
        <li key={brand.id} className="brands-static-item" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
          <BrandMark brand={brand} />
        </li>
      ))}
    </ul>
  </section>
);
