import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';

export const VerticalShort: React.FC = () => {
  const frame = useCurrentFrame();
  const accent = '#38bdf8';
  const pulse = interpolate(Math.sin(frame / 8), [-1, 1], [0.96, 1.04]);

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
          padding: '10px 22px',
          borderRadius: 999,
          border: `1px solid ${accent}`,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 3,
        }}
      >
        SHORT • 9:16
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
          fontWeight: 800,
          lineHeight: 1.2,
        }}
      >
        BUILT IN CODE. RENDERED IN CLOUD.
      </div>
    </AbsoluteFill>
  );
};
