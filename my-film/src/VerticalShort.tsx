import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';

export const VerticalShort: React.FC = () => {
  const frame = useCurrentFrame();
  const accent = '#f59e0b';
  const pulse = interpolate(Math.sin(frame / 7), [-1, 1], [0.95, 1.05]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090d',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#f8fafc',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 140,
          padding: '10px 24px',
          borderRadius: 999,
          border: `2px solid ${accent}`,
          color: accent,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 3,
        }}
      >
        DAY 30 • 140 BPM
      </div>

      <div style={{ transform: `scale(${pulse})` }}>
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 240,
          textAlign: 'center',
          padding: '0 48px',
          fontSize: 44,
          fontWeight: 900,
          lineHeight: 1.2,
        }}
      >
        STOP RUSHING. LOCK THE RHYTHM.
      </div>
    </AbsoluteFill>
  );
};
