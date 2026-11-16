import React from 'react';

interface GearCard {
  tag: string;
  title: string;
  detail: string;
}

const PRODUCTION_ARSENAL: GearCard[] = [
  {
    tag: 'BODY / SENSOR',
    title: 'ARRI Alexa Mini LF / RED V-Raptor 8K VV',
    detail: 'Large-Format Cinema Sensors, 16+ Stops Dynamic Range, Dual Native ISO, ProRes 4444 XQ Internal',
  },
  {
    tag: 'OPTICS / GLASS',
    title: 'ARRI Master Anamorphic / Cooke S4/i Primes',
    detail: 'Optical Flare Suppression, Anamorphic Oval Bokeh, Edge-to-Edge Sharpness, Chiaroscuro Texture',
  },
  {
    tag: 'STABILIZATION / MOTION',
    title: 'DJI Ronin 2 / Master Wheels / Ready Rig',
    detail: 'Heavy-Payload 3-Axis Motorized Gimbal, Inertia Wheels, High-Velocity Tracking Vehicles',
  },
  {
    tag: 'LIGHTING / SHAPING',
    title: 'Aputure 1200d Pro / Nanlux Evoke 1200B / Astera Tubes',
    detail: 'High-CRI 98+ Daylight & Bicolor Fixtures, Fresnel Spot Systems, Precision Chiaroscuro Contrast',
  },
  {
    tag: 'AUDIO / TELEMETRY',
    title: 'Sound Devices 833 / Sennheiser MKH 416 / Tentacle Sync',
    detail: '32-Bit Dual-Preamplifier Float Recording, RF Shotgun Isolation, Jam-Synced Wireless Timecode',
  },
];

const POST_STACK: GearCard[] = [
  {
    tag: 'COLOR / RETOUCHING',
    title: 'DaVinci Resolve Studio 19 / Advanced Control Surface',
    detail: 'ACEScc 1.3 Color Managed Pipeline, Custom Film Emulation LUTs, DCI-P3 & Rec.2020 Color Calibration',
  },
  {
    tag: 'EDITING / NON-LINEAR',
    title: 'Apple Final Cut Pro / Adobe Premiere Pro 4K Suites',
    detail: 'Native ProRes 4444 XQ Offline/Online Conforming, High-Throughput NVMe RAID Workstations',
  },
  {
    tag: 'SOUND DESIGN / SPATIAL',
    title: 'Blackmagic Fairlight / Pro Tools Ultimate',
    detail: 'Surround 5.1 & Stereo Mastering, Dialogue Restoration, Foley Sound Design, Sub-Bass Weight',
  },
  {
    tag: 'VFX / MOTION DESIGN',
    title: 'Maxon Cinema 4D / Adobe After Effects',
    detail: 'Kinetic Typography, Product Explainer CGI, Camera Matchmoving, Photorealistic Visual Integration',
  },
  {
    tag: 'DELIVERY / ARCHIVE',
    title: 'DCI Cinema DCP / Broadcast Apple ProRes Masters',
    detail: 'Television Commercial Standards, Streaming Web Optimization, Full Uncompressed 8K RAW Archive',
  },
];

export const GearStackSection: React.FC = () => {
  return (
    <section className="section-block cine-panel" id="gear">
      <div className="section-header-row">
        <div>
          <span className="section-kicker">ARSENAL / CAPABILITIES</span>
          <h2 className="section-title">Cinema Gear &amp; Software Stack</h2>
        </div>
        <div className="header-meta-badge">
          <span className="section-counter">04 / 04</span>
        </div>
      </div>

      <div className="gear-software-grid">
        {/* Production Hardware Column */}
        <div className="gear-sub-col">
          <div className="gear-col-header">
            <span className="gear-sub-kicker">HARDWARE RIG</span>
            <h3 className="minimal-heading">Production Arsenal</h3>
          </div>
          <div className="gear-spec-cards-grid">
            {PRODUCTION_ARSENAL.map((gear, idx) => (
              <div key={idx} className="gear-spec-card">
                <span className="gear-spec-tag">{gear.tag}</span>
                <strong className="gear-spec-title">{gear.title}</strong>
                <span className="gear-spec-detail">{gear.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Post-Production Software Column */}
        <div className="gear-sub-col">
          <div className="gear-col-header">
            <span className="gear-sub-kicker">WORKFLOW / PIPELINE</span>
            <h3 className="minimal-heading">Post-Production Stack</h3>
          </div>
          <div className="gear-spec-cards-grid">
            {POST_STACK.map((gear, idx) => (
              <div key={idx} className="gear-spec-card">
                <span className="gear-spec-tag">{gear.tag}</span>
                <strong className="gear-spec-title">{gear.title}</strong>
                <span className="gear-spec-detail">{gear.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
