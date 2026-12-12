import React from 'react';
import { AbsoluteFill } from 'remotion';

export const ThumbnailCard: React.FC<{
  badge: string;
  headline: string;
  accent: string;
  mood: string;
}> = ({ badge, headline, accent }) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 72% 35%, ${accent}38 0%, #07090d 65%)`,
        justifyContent: 'center',
        padding: 84,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          padding: '10px 24px',
          borderRadius: 999,
          backgroundColor: `${accent}22`,
          border: `2px solid ${accent}`,
          color: '#f8fafc',
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 3,
          marginBottom: 28,
        }}
      >
        {badge}
      </div>

      <div
        style={{
          fontSize: 116,
          fontWeight: 900,
          lineHeight: 0.98,
          color: '#ffffff',
          textShadow: `0 0 38px ${accent}77`,
          maxWidth: 1000,
        }}
      >
        {headline}
      </div>

      <div
        style={{
          marginTop: 32,
          width: 260,
          height: 8,
          borderRadius: 4,
          backgroundColor: accent,
        }}
      />
    </AbsoluteFill>
  );
};
