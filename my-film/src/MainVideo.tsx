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

const SceneFrame: React.FC<{
  caption: string;
  accent: string;
  shadowScale: number;
  showShadowLine?: string;
}> = ({ caption, accent, shadowScale, showShadowLine }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 24), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const captionOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090d',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        opacity: fadeOut,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}26 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 72,
          color: '#f1f5f9',
          fontSize: 32,
          fontWeight: 600,
          letterSpacing: 0.3,
          opacity: captionOpacity,
        }}
      >
        {caption}
      </div>

      <div
        style={{
          transform: `scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 96,
          marginTop: 36,
        }}
      >
        <ShadowCharacter accent={accent} frame={frame} variant="protagonist" />
        <div
          style={{
            transform: `scale(${shadowScale})`,
            transformOrigin: 'bottom center',
          }}
        >
          <ShadowCharacter accent={accent} frame={frame} variant="shadow" />
        </div>
      </div>

      {showShadowLine ? (
        <div
          style={{
            position: 'absolute',
            bottom: 148,
            color: accent,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: 1,
            opacity: captionOpacity,
          }}
        >
          {showShadowLine}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          bottom: 112,
          left: 140,
          right: 140,
          height: 2,
          backgroundColor: '#334155',
        }}
      />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#07090d' }}>
      <ProceduralSfx />

      <Sequence from={0} durationInFrames={900}>
        <SceneFrame
          caption="Starting slow is not falling behind."
          accent="#38bdf8"
          shadowScale={1.0}
        />
      </Sequence>

      <Sequence from={900} durationInFrames={900}>
        <SceneFrame
          caption="Forcing every step makes the weight feel heavier."
          showShadowLine="Faster. Harder. Don't stop."
          accent="#f97316"
          shadowScale={1.24}
        />
      </Sequence>

      <Sequence from={1800} durationInFrames={900}>
        <SceneFrame
          caption="A pace you can keep tomorrow wins."
          accent="#38bdf8"
          shadowScale={0.95}
        />
      </Sequence>

      <Sequence from={2700} durationInFrames={900}>
        <TitleCard title="CHRONICLE" subtitle="BUILT TO LAST" accent="#38bdf8" />
      </Sequence>
    </AbsoluteFill>
  );
};
