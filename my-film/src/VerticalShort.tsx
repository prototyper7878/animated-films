import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';

export const VerticalShort: React.FC = () => {
  const frame = useCurrentFrame();
  const accent = '#38bdf8';
  const breath = interpolate(Math.sin(frame / 18), [-1, 1], [0.98, 1.02]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090d',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#f8fafc',
        padding: '0 64px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 620,
          height: 620,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}24 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 220,
          fontSize: 42,
          fontWeight: 700,
          textAlign: 'center',
          lineHeight: 1.25,
        }}
      >
        Consistency beats intensity.
      </div>

      <div style={{ transform: `scale(${breath})` }}>
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 260,
          textAlign: 'center',
          fontSize: 32,
          fontWeight: 600,
          color: '#cbd5e1',
        }}
      >
        Show up again tomorrow.
      </div>
    </AbsoluteFill>
  );
};
