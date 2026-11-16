import React from 'react';

export const HeaderWaveformGraph: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-10">
      {/* Background SVG Waveform & Frequency Graph */}
      <svg
        className="w-full h-full object-cover"
        preserveAspectRatio="none"
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="headerWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0.05" />
            <stop offset="25%" stopColor="white" stopOpacity="0.35" />
            <stop offset="50%" stopColor="white" stopOpacity="0.6" />
            <stop offset="75%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="barGrad" x1="0" y1="80" x2="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0.4" />
          </linearGradient>

          <pattern id="headerGridPattern" width="40" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="20" x2="40" y2="20" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
            <line x1="40" y1="0" x2="40" y2="20" stroke="white" strokeOpacity="0.05" strokeWidth="0.5" />
          </pattern>
        </defs>

        {/* Subtle Calibration Grid */}
        <rect width="1440" height="80" fill="url(#headerGridPattern)" />

        {/* Cinema Sound Frequency Bars (Left side) */}
        {[
          { x: 120, h: 22 }, { x: 135, h: 36 }, { x: 150, h: 28 }, { x: 165, h: 48 },
          { x: 180, h: 32 }, { x: 195, h: 56 }, { x: 210, h: 42 }, { x: 225, h: 26 },
          { x: 240, h: 38 }, { x: 255, h: 50 }, { x: 270, h: 34 }, { x: 285, h: 20 },
        ].map((bar, i) => (
          <rect
            key={`bar-l-${i}`}
            x={bar.x}
            y={80 - bar.h}
            width="4"
            height={bar.h}
            fill="url(#barGrad)"
            rx="1"
          />
        ))}

        {/* Master Cinema Audio Waveform Curve 1 */}
        <path
          d="M0,45 Q120,20 240,42 T480,38 T720,28 T960,46 T1200,32 T1440,40"
          stroke="url(#headerWaveGrad)"
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />

        {/* Dynamic Studio Audio Peak Curve 2 */}
        <path
          d="M0,52 C180,18 320,60 520,32 C720,12 880,55 1080,24 C1240,48 1360,35 1440,44"
          stroke="url(#headerWaveGrad)"
          strokeWidth="1.5"
        />

        {/* Dynamic Studio Audio Peak Curve 3 (Sub-bass / Low frequencies) */}
        <path
          d="M0,60 Q200,45 400,62 T800,50 T1200,64 T1440,55"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        {/* Cinema Sound Frequency Bars (Right side) */}
        {[
          { x: 1140, h: 18 }, { x: 1155, h: 32 }, { x: 1170, h: 46 }, { x: 1185, h: 28 },
          { x: 1200, h: 54 }, { x: 1215, h: 38 }, { x: 1230, h: 48 }, { x: 1245, h: 26 },
          { x: 1260, h: 34 }, { x: 1275, h: 22 },
        ].map((bar, i) => (
          <rect
            key={`bar-r-${i}`}
            x={bar.x}
            y={80 - bar.h}
            width="4"
            height={bar.h}
            fill="url(#barGrad)"
            rx="1"
          />
        ))}

        {/* Audio Decibel / Frequency Telemetry Ticks */}
        <text x="310" y="22" fill="white" fillOpacity="0.3" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.1em">
          MASTER BUS: 48kHz // 24-BIT
        </text>
        <text x="1020" y="22" fill="white" fillOpacity="0.3" fontSize="8" fontFamily="'Plus Jakarta Sans', sans-serif" letterSpacing="0.1em">
          PEAK: -0.2dB // LUFS: -14.1
        </text>
      </svg>
    </div>
  );
};
