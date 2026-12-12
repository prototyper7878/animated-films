import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const TitleCard: React.FC<{
  title: string;
  subtitle: string;
  accent: string;
}> = ({ title, subtitle, accent }) => {
  const frame = useCurrentFrame();
  const typedCount = Math.min(title.length, Math.floor(frame / 4));
  const visibleTitle = title.slice(0, typedCount);
  const lineWidth = interpolate(frame, [20, 90], [0, 340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [240, 299], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05070a',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ color: '#ffffff', fontSize: 92, fontWeight: 900, letterSpacing: 8 }}>
        {visibleTitle}
        <span style={{ color: accent }}>_</span>
      </div>
      <div style={{ marginTop: 18, height: 5, width: lineWidth, backgroundColor: accent, borderRadius: 3 }} />
      <div style={{ marginTop: 22, color: '#cbd5e1', fontSize: 24, letterSpacing: 4 }}>{subtitle}</div>
    </AbsoluteFill>
  );
};
