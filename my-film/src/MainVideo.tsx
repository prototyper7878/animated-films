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

const TestBeat: React.FC<{
  caption: string;
  accent: string;
  shadowScale: number;
  shadowLine?: string;
}> = ({ caption, accent, shadowScale, shadowLine }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 18), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const captionOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090d',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Comic Neue', system-ui, sans-serif",
        opacity: fadeOut,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 660,
          height: 660,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}28 0%, transparent 72%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 64,
          color: '#f8fafc',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 0.4,
          opacity: captionOpacity,
        }}
      >
        {caption}
      </div>

      <div
        style={{
          transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 92,
          marginTop: 32,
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

      {shadowLine ? (
        <div
          style={{
            position: 'absolute',
            bottom: 146,
            color: accent,
            fontSize: 24,
            fontWeight: 700,
            opacity: captionOpacity,
          }}
        >
          {shadowLine}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          bottom: 108,
          left: 140,
          right: 140,
          height: 2,
          backgroundColor: '#475569',
        }}
      />

      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 24, backgroundColor: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 24, backgroundColor: '#000' }} />
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#07090d' }}>
      <ProceduralSfx />

      <Sequence from={0} durationInFrames={100}>
        <TestBeat
          caption="Starting quiet before the rush."
          accent="#38bdf8"
          shadowScale={1.0}
        />
      </Sequence>

      <Sequence from={100} durationInFrames={100}>
        <TestBeat
          caption="The shadow grows when you hurry."
          shadowLine="Go faster."
          accent="#f59e0b"
          shadowScale={1.2}
        />
      </Sequence>

      <Sequence from={200} durationInFrames={100}>
        <TestBeat
          caption="Steady wins the next step."
          accent="#38bdf8"
          shadowScale={0.95}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
