import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';
import { ProceduralSfx } from './audio/ProceduralSfx';
import { TitleCard } from './components/TitleCard';

const ActPanel: React.FC<{
  dayLabel: string;
  bpmLabel: string;
  topText: string;
  shadowLine?: string;
  bottomTag: string;
  accent: string;
  shadowScale?: number;
  scrollSpeed?: number;
}> = ({
  dayLabel,
  bpmLabel,
  topText,
  shadowLine,
  bottomTag,
  accent,
  shadowScale = 1.15,
  scrollSpeed = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const glow = interpolate(Math.sin(frame / 10), [-1, 1], [0.45, 0.92]);
  const bgOffset = (frame * scrollSpeed) % 480;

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
      {/* Distant dark city skyline silhouettes */}
      <div
        style={{
          position: 'absolute',
          bottom: 105,
          left: -bgOffset,
          width: 2880,
          height: 260,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 36,
          opacity: 0.25,
          pointerEvents: 'none',
        }}
      >
        {[120, 190, 95, 230, 140, 175, 110, 210, 130, 185, 100, 220].map((h, i) => (
          <div
            key={i}
            style={{
              width: 110,
              height: h,
              backgroundColor: '#111827',
              borderTop: `1px solid ${accent}44`,
            }}
          />
        ))}
      </div>

      {/* Object light source glow */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}2e 0%, transparent 70%)`,
          opacity: glow,
          pointerEvents: 'none',
        }}
      />

      {/* Top-left DAY counter */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 56,
          padding: '8px 18px',
          borderRadius: 999,
          border: `1px solid ${accent}`,
          backgroundColor: '#0b0f17',
          color: '#f8fafc',
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2,
        }}
      >
        {dayLabel}
      </div>

      {/* Top-right BPM counter */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          right: 56,
          padding: '8px 18px',
          borderRadius: 999,
          border: `1px solid ${accent}66`,
          backgroundColor: '#0b0f17',
          color: accent,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2,
        }}
      >
        {bpmLabel}
      </div>

      {/* Top-center narrator line */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          maxWidth: 920,
          textAlign: 'center',
          color: '#f1f5f9',
          fontSize: 28,
          fontWeight: 600,
          opacity: interpolate(frame, [0, 18, 540, 585], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {topText}
      </div>

      {/* Protagonist & taller Shadow */}
      <div
        style={{
          transform: `scale(${entry})`,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 84,
          marginTop: 40,
        }}
      >
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
        <div style={{ transform: `scale(${shadowScale})`, transformOrigin: 'bottom center' }}>
          <ShadowCharacter accent={accent} frame={frame} variant="shadow" />
        </div>
      </div>

      {shadowLine ? (
        <div
          style={{
            position: 'absolute',
            right: 140,
            top: '36%',
            padding: '10px 18px',
            borderRadius: 12,
            border: `1px solid ${accent}`,
            backgroundColor: '#090d16',
            color: accent,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {shadowLine}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          bottom: 132,
          color: accent,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        {bottomTag}
      </div>

      {/* Thin floor line */}
      <div
        style={{
          position: 'absolute',
          bottom: 105,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: '#475569',
        }}
      />

      {/* Thin top/bottom letterbox bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 28, backgroundColor: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, backgroundColor: '#000' }} />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <ProceduralSfx />

      {/* Act 1: Blinking red light & Day 01 start (0:00-0:20) */}
      <Sequence from={0} durationInFrames={600}>
        <ActPanel
          dayLabel="DAY 01"
          bpmLabel="118 BPM"
          topText="One blinking light. One floor line."
          shadowLine="Too slow."
          bottomTag="THE 3:00 AM COUNTER"
          accent="#ef4444"
          shadowScale={1.05}
          scrollSpeed={1.5}
        />
      </Sequence>

      {/* Act 2: Over-pushing & Shadow growing taller (0:20-0:50) */}
      <Sequence from={600} durationInFrames={900}>
        <ActPanel
          dayLabel="DAY 07"
          bpmLabel="168 BPM"
          topText="Chasing speed burns out the rhythm."
          shadowLine="Push harder!"
          bottomTag="TENSION RISES"
          accent="#f97316"
          shadowScale={1.32}
          scrollSpeed={5.5}
        />
      </Sequence>

      {/* Act 3: Locking into 140 BPM & city momentum (0:50-1:40) */}
      <Sequence from={1500} durationInFrames={1500}>
        <ActPanel
          dayLabel="DAY 30"
          bpmLabel="140 BPM"
          topText="Steady beats outlast every sprint."
          shadowLine="Steady now."
          bottomTag="CALM CADENCE"
          accent="#f59e0b"
          shadowScale={0.92}
          scrollSpeed={3.2}
        />
      </Sequence>

      {/* Act 4: Signature Title Card & fade to black (1:40-2:00) */}
      <Sequence from={3000} durationInFrames={600}>
        <TitleCard title="STEADY" subtitle="140 BPM • CHRONICLE REELS" accent="#f59e0b" />
      </Sequence>
    </AbsoluteFill>
  );
};
