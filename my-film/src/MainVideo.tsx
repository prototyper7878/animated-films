import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';
import { ProceduralSfx } from './audio/ProceduralSfx';
import { TitleCard } from './components/TitleCard';

const SceneBeat: React.FC<{
  caption: string;
  subline: string;
  accent: string;
  dayLabel: string;
}> = ({ caption, subline, accent, dayLabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const glowPulse = interpolate(Math.sin(frame / 12), [-1, 1], [0.55, 0.95]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090d',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          opacity: glowPulse,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 56,
          padding: '8px 16px',
          border: `1px solid ${accent}88`,
          borderRadius: 999,
          color: '#f8fafc',
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        {dayLabel}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 48,
          textAlign: 'center',
          color: '#e2e8f0',
          fontSize: 28,
          fontWeight: 600,
          opacity: interpolate(frame, [0, 15, 255, 285], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {caption}
      </div>

      <div style={{ transform: `scale(${pop})`, display: 'flex', alignItems: 'center', gap: 90 }}>
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
        <ShadowCharacter accent={accent} frame={frame} variant="shadow" />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 135,
          color: accent,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 1.5,
        }}
      >
        {subline}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 105,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: '#334155',
        }}
      />

      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 28, backgroundColor: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, backgroundColor: '#000' }} />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <ProceduralSfx />
      <Sequence from={0} durationInFrames={300}>
        <SceneBeat
          dayLabel="DAY 01"
          caption="No voiceover. Every frame carved in code."
          subline="LIGHT ONLY FROM THE SCENE"
          accent="#38bdf8"
        />
      </Sequence>
      <Sequence from={300} durationInFrames={300}>
        <SceneBeat
          dayLabel="DAY 14"
          caption="The shadow grows taller when momentum dips."
          subline="KEEP THE RHYTHM ALIVE"
          accent="#f97316"
        />
      </Sequence>
      <Sequence from={600} durationInFrames={300}>
        <TitleCard title="CHRONICLE" subtitle="ZERO-COST CODE CINEMA" accent="#38bdf8" />
      </Sequence>
    </AbsoluteFill>
  );
};
