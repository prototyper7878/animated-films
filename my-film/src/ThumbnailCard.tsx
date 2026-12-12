import React from 'react';
import { AbsoluteFill } from 'remotion';

const ACCENT = '#f59e0b';
const HERO_COLOR = '#38bdf8';
const PROP_STROKE = '#64748b';

export const ThumbnailCard: React.FC<{
  badge: string;
  headline: string;
  accent: string;
  mood: string;
}> = ({ badge, headline, accent = ACCENT }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06080c',
        justifyContent: 'center',
        padding: 96,
        fontFamily: "'Comic Neue', cursive, sans-serif",
      }}
    >
      {/* Object-sourced soft glow */}
      <div
        style={{
          position: 'absolute',
          right: 180,
          top: 120,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Thin floor line */}
      <div
        style={{
          position: 'absolute',
          bottom: 92,
          left: 96,
          right: 96,
          height: 2,
          backgroundColor: PROP_STROKE,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          color: HERO_COLOR,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 2.5,
          marginBottom: 18,
        }}
      >
        {badge}
      </div>

      <div
        style={{
          fontSize: 112,
          fontWeight: 800,
          lineHeight: 0.98,
          color: '#ffffff',
          maxWidth: 980,
        }}
      >
        {headline}
      </div>

      {/* Wavy accent underline */}
      <svg width="340" height="22" viewBox="0 0 340 22" style={{ marginTop: 22 }}>
        <path
          d="M 4 11 Q 36 2, 68 11 T 132 11 T 196 11 T 260 11 T 324 11"
          fill="none"
          stroke={accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </AbsoluteFill>
  );
};
