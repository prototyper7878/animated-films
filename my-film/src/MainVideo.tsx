import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ShadowCharacter } from './components/ShadowCharacter';
import { ProceduralSfx } from './audio/ProceduralSfx';
import { TitleCard } from './components/TitleCard';

interface ActConfig {
  dayLabel: string;
  startBpm: number;
  endBpm: number;
  topText: string;
  shadowLine?: string;
  bottomTag: string;
  accent: string;
  shadowScale: number;
  scrollSpeed: number;
  beatFrames: number;
  montageCut?: boolean;
}

const ActPanel: React.FC<ActConfig> = ({
  dayLabel,
  startBpm,
  endBpm,
  topText,
  shadowLine,
  bottomTag,
  accent,
  shadowScale,
  scrollSpeed,
  beatFrames,
  montageCut = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth spring entrance plus subtle push-in during emotional/tense holds
  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 135, mass: 0.9 },
  });
  const cameraPush = interpolate(frame, [0, durationInFrames], [1.0, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rhythmic pulse synced to beatFrames (e.g. ~140 BPM cadence or montage bursts)
  const beatPhase = (frame % beatFrames) / beatFrames;
  const beatPulse = Math.pow(1 - Math.min(1, beatPhase * 2.2), 2);
  const ambientGlow = interpolate(Math.sin(frame / 11), [-1, 1], [0.42, 0.88]);
  const combinedGlow = Math.min(1, ambientGlow + beatPulse * 0.28);

  // Live BPM counter trajectory across the act
  const liveBpm = Math.round(
    interpolate(frame, [0, durationInFrames], [startBpm, endBpm], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Parallax city skyline & floor beat markers
  const farSkylineOffset = (frame * scrollSpeed * 0.65) % 640;
  const nearBuildingsOffset = (frame * scrollSpeed * 1.15) % 480;
  const floorMarkerOffset = (frame * scrollSpeed * 1.4) % 160;

  // Hard cut / flash accent on montage beats
  const montageFlash = montageCut
    ? interpolate(frame % 30, [0, 3, 10], [0.22, 0.06, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  // Narrator text fade-in and fade-out
  const captionOpacity = interpolate(
    frame,
    [0, 18, Math.max(20, durationInFrames - 55), durationInFrames - 18],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Shadow line subtle float & entrance
  const shadowLineOpacity = interpolate(frame, [24, 42, durationInFrames - 30], [0, 1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shadowLineBob = Math.sin(frame / 9) * 5;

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
      {/* Far parallax city silhouette layer */}
      <div
        style={{
          position: 'absolute',
          bottom: 105,
          left: -farSkylineOffset,
          width: 3200,
          height: 300,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 48,
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        {[150, 240, 125, 275, 170, 210, 140, 260, 160, 225, 130, 250, 180, 200].map((h, i) => (
          <div
            key={`far-${i}`}
            style={{
              width: 130,
              height: h,
              backgroundColor: '#0f172a',
              borderTop: `1px solid ${accent}33`,
            }}
          />
        ))}
      </div>

      {/* Near parallax city silhouette layer */}
      <div
        style={{
          position: 'absolute',
          bottom: 105,
          left: -nearBuildingsOffset,
          width: 2880,
          height: 240,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 36,
          opacity: 0.26,
          pointerEvents: 'none',
        }}
      >
        {[115, 185, 95, 225, 135, 170, 105, 205, 125, 180, 98, 215].map((h, i) => (
          <div
            key={`near-${i}`}
            style={{
              width: 108,
              height: h,
              backgroundColor: '#111827',
              borderTop: `1.5px solid ${accent}55`,
            }}
          />
        ))}
      </div>

      {/* Object light source glow (lamp / pulse aura) */}
      <div
        style={{
          position: 'absolute',
          top: 85,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          opacity: combinedGlow,
          transform: `scale(${0.96 + beatPulse * 0.08})`,
          pointerEvents: 'none',
        }}
      />

      {/* Subtle montage impact flash */}
      {montageFlash > 0 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: accent,
            opacity: montageFlash,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {/* Top-left DAY badge */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 56,
          padding: '8px 18px',
          borderRadius: 999,
          border: `1.5px solid ${accent}`,
          backgroundColor: '#0b0f17',
          color: '#f8fafc',
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2,
          transform: `scale(${1 + beatPulse * 0.04})`,
        }}
      >
        {dayLabel}
      </div>

      {/* Top-right live BPM readout */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          right: 56,
          padding: '8px 18px',
          borderRadius: 999,
          border: `1.5px solid ${accent}88`,
          backgroundColor: '#0b0f17',
          color: accent,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: accent,
            transform: `scale(${0.85 + beatPulse * 0.55})`,
          }}
        />
        {liveBpm} BPM
      </div>

      {/* Top-center narrator line (concise, max 8 words) */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          maxWidth: 880,
          textAlign: 'center',
          color: '#f1f5f9',
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: 0.4,
          opacity: captionOpacity,
        }}
      >
        {topText}
      </div>

      {/* Stage subject group: protagonist + shadow */}
      <div
        style={{
          transform: `scale(${entrySpring * cameraPush})`,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 88,
          marginTop: 42,
        }}
      >
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
        <div
          style={{
            transform: `scale(${shadowScale * (1 + beatPulse * 0.03)})`,
            transformOrigin: 'bottom center',
          }}
        >
          <ShadowCharacter accent={accent} frame={frame} variant="shadow" />
        </div>
      </div>

      {/* Shadow inner-voice callout */}
      {shadowLine ? (
        <div
          style={{
            position: 'absolute',
            right: 132,
            top: '35%',
            padding: '10px 20px',
            borderRadius: 12,
            border: `1.5px solid ${accent}`,
            backgroundColor: '#090d16ee',
            color: accent,
            fontSize: 24,
            fontWeight: 700,
            opacity: shadowLineOpacity,
            transform: `translateY(${shadowLineBob}px)`,
            boxShadow: `0 0 24px ${accent}33`,
          }}
        >
          {shadowLine}
        </div>
      ) : null}

      {/* Bottom rhythmic cue tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 132,
          color: accent,
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: 2.5,
          opacity: interpolate(beatPulse, [0, 1], [0.78, 1]),
        }}
      >
        {bottomTag}
      </div>

      {/* Moving stride ticks along the floor baseline */}
      <div
        style={{
          position: 'absolute',
          bottom: 97,
          left: -floorMarkerOffset,
          width: 2400,
          height: 8,
          display: 'flex',
          gap: 154,
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: 14 }).map((_, idx) => (
          <div
            key={`tick-${idx}`}
            style={{
              width: 6,
              height: 8,
              backgroundColor: accent,
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      {/* Crisp thin floor line */}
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

      {/* Thin top and bottom cinema letterbox bars */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 28,
          backgroundColor: '#000',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 28,
          backgroundColor: '#000',
        }}
      />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <ProceduralSfx />

      {/* Act 1: Blinking red indicator & Day 01 start (0:00–0:20) */}
      <Sequence from={0} durationInFrames={600}>
        <ActPanel
          dayLabel="DAY 01"
          startBpm={118}
          endBpm={132}
          topText="One blinking light. One floor line."
          shadowLine="Too slow."
          bottomTag="THE 3:00 AM COUNTER"
          accent="#ef4444"
          shadowScale={1.06}
          scrollSpeed={1.6}
          beatFrames={26}
        />
      </Sequence>

      {/* Act 2: Over-pushing & Shadow growing taller (0:20–0:50) */}
      <Sequence from={600} durationInFrames={900}>
        <ActPanel
          dayLabel="DAY 07"
          startBpm={144}
          endBpm={168}
          topText="Chasing speed burns out the rhythm."
          shadowLine="Push harder!"
          bottomTag="TENSION RISES"
          accent="#f97316"
          shadowScale={1.32}
          scrollSpeed={5.4}
          beatFrames={18}
          montageCut
        />
      </Sequence>

      {/* Act 3: Locking into 140 BPM & steady momentum (0:50–1:40) */}
      <Sequence from={1500} durationInFrames={1500}>
        <ActPanel
          dayLabel="DAY 30"
          startBpm={148}
          endBpm={140}
          topText="Steady beats outlast every sprint."
          shadowLine="Steady now."
          bottomTag="CALM CADENCE • 140 BPM"
          accent="#f59e0b"
          shadowScale={0.94}
          scrollSpeed={3.2}
          beatFrames={22}
        />
      </Sequence>

      {/* Act 4: Signature Title Card & fade to black (1:40–2:00) */}
      <Sequence from={3000} durationInFrames={600}>
        <TitleCard title="STEADY" subtitle="140 BPM • CHRONICLE REELS" accent="#f59e0b" />
      </Sequence>
    </AbsoluteFill>
  );
};
