import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ProceduralSfx } from './audio/ProceduralSfx';

const ACCENT = '#f59e0b';
const HERO_COLOR = '#38bdf8';
const SHADOW_COLOR = '#030406';
const FLOOR_COLOR = '#475569';
const PROP_STROKE = '#64748b';
const BG_DARK = '#06080c';

const WobblyCrowbar: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
}> = ({ x, y, rotation = 0, scale = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      <path
        d="M -68 -8 C -82 -14, -84 14, -64 16 C -52 17, -46 7, -38 4 L 64 -4 C 74 -5, 78 5, 68 8 L -36 14 C -48 16, -54 24, -66 22"
        fill="#475569"
        stroke={PROP_STROKE}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -62 3 L 62 -2"
        stroke={ACCENT}
        strokeWidth="1.5"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </g>
  );
};

interface VerticalCharacterProps {
  variant: 'hero' | 'shadow';
  frame: number;
  browMood: 'tense' | 'worried' | 'determined' | 'calm';
  squashX?: number;
  squashY?: number;
  stridePhase?: number;
  hasCrowbar?: boolean;
  crouched?: boolean;
  leanAngle?: number;
}

const VerticalCharacter: React.FC<VerticalCharacterProps> = ({
  variant,
  frame,
  browMood,
  squashX = 1,
  squashY = 1,
  stridePhase = 0,
  hasCrowbar = false,
  crouched = false,
  leanAngle = 0,
}) => {
  const isHero = variant === 'hero';
  const fill = isHero ? HERO_COLOR : SHADOW_COLOR;
  const stroke = isHero ? '#0f172a' : ACCENT;
  const featureStroke = isHero ? '#04121d' : ACCENT;

  const swing = Math.sin(stridePhase) * 26;
  const counterSwing = -swing * 0.85;
  const crouchOffsetY = crouched ? 24 : 0;

  let leftBrow = 'M 54 62 L 78 62';
  let rightBrow = 'M 98 62 L 122 62';
  if (browMood === 'tense') {
    leftBrow = 'M 54 57 L 79 65';
    rightBrow = 'M 122 57 L 97 65';
  } else if (browMood === 'worried') {
    leftBrow = 'M 54 66 L 78 58';
    rightBrow = 'M 122 66 L 98 58';
  } else if (browMood === 'determined') {
    leftBrow = 'M 54 55 L 79 64';
    rightBrow = 'M 122 55 L 97 64';
  }

  const idleBob = Math.sin(frame / 9) * 3;
  const browTwitch =
    browMood === 'tense' || browMood === 'worried'
      ? Math.sin(frame * 0.45) * 1.4
      : 0;

  return (
    <div
      style={{
        transform: `translateY(${crouchOffsetY + idleBob}px) rotate(${leanAngle}deg) scaleX(${squashX}) scaleY(${squashY})`,
        transformOrigin: 'bottom center',
        filter: isHero ? undefined : `drop-shadow(0 0 12px ${ACCENT}66)`,
      }}
    >
      <svg width="180" height="270" viewBox="0 0 180 270" style={{ overflow: 'visible' }}>
        <path
          d={`M 84 166 Q ${80 + counterSwing * 0.5} 206, ${82 + counterSwing} 248`}
          fill="none"
          stroke={stroke}
          strokeWidth="12"
          strokeLinecap="round"
        />
        {!isHero ? (
          <path
            d={`M 84 166 Q ${80 + counterSwing * 0.5} 206, ${82 + counterSwing} 248`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : null}

        <path
          d={`M 96 166 Q ${100 + swing * 0.5} 206, ${98 + swing} 248`}
          fill="none"
          stroke={fill}
          strokeWidth="12"
          strokeLinecap="round"
        />
        {!isHero ? (
          <path
            d={`M 96 166 Q ${100 + swing * 0.5} 206, ${98 + swing} 248`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : null}

        <rect
          x="74"
          y="112"
          width="32"
          height="58"
          rx="15"
          fill={fill}
          stroke={stroke}
          strokeWidth={isHero ? '2' : '3.5'}
        />

        <path
          d={`M 76 124 Q ${54 + counterSwing * 0.7} 152, ${46 + counterSwing} 176`}
          fill="none"
          stroke={isHero ? fill : stroke}
          strokeWidth="10"
          strokeLinecap="round"
        />

        <circle
          cx="90"
          cy="72"
          r="44"
          fill={fill}
          stroke={stroke}
          strokeWidth={isHero ? '2' : '4'}
        />

        {isHero ? (
          <>
            <circle cx="72" cy="74" r="4.5" fill={featureStroke} />
            <circle cx="108" cy="74" r="4.5" fill={featureStroke} />
          </>
        ) : (
          <>
            <line
              x1="64"
              y1="74"
              x2="80"
              y2="76"
              stroke={ACCENT}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1="116"
              y1="74"
              x2="100"
              y2="76"
              stroke={ACCENT}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        )}

        <g transform={`translate(0, ${browTwitch})`}>
          <path
            d={leftBrow}
            fill="none"
            stroke={featureStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={rightBrow}
            fill="none"
            stroke={featureStroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        <path
          d={
            browMood === 'tense' || browMood === 'worried'
              ? 'M 78 96 Q 90 91, 102 96'
              : 'M 78 95 L 102 95'
          }
          fill="none"
          stroke={featureStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <path
          d={`M 104 124 Q ${126 + swing * 0.6} 148, ${124 + swing * 0.5} 166`}
          fill="none"
          stroke={fill}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {!isHero ? (
          <path
            d={`M 104 124 Q ${126 + swing * 0.6} 148, ${124 + swing * 0.5} 166`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : null}

        {isHero && hasCrowbar ? (
          <WobblyCrowbar
            x={124 + swing * 0.5}
            y={166}
            rotation={browMood === 'determined' ? -24 : -10}
            scale={0.85}
          />
        ) : null}
      </svg>
    </div>
  );
};

const ShortHudAndBars: React.FC<{
  day: number;
  caption: string;
  frame: number;
  durationInFrames: number;
  scrollOffset?: number;
}> = ({ day, caption, frame, durationInFrames, scrollOffset = 0 }) => {
  const opacity = interpolate(
    frame,
    [0, 14, Math.max(16, durationInFrames - 22), durationInFrames - 6],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const tickShift = scrollOffset % 160;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 64,
          padding: '6px 14px',
          borderRadius: 6,
          border: `1.5px solid ${PROP_STROKE}`,
          backgroundColor: '#0b0f17cc',
          color: '#f8fafc',
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.5,
          pointerEvents: 'none',
        }}
      >
        DAY {String(day).padStart(2, '0')}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 170,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 920,
          color: '#f8fafc',
          fontSize: 34,
          fontWeight: 700,
          textAlign: 'center',
          letterSpacing: 0.4,
          opacity,
          pointerEvents: 'none',
        }}
      >
        {caption}
      </div>

      {scrollOffset > 0 ? (
        <div
          style={{
            position: 'absolute',
            bottom: 326,
            left: -tickShift,
            width: 1800,
            height: 6,
            display: 'flex',
            gap: 154,
            opacity: 0.45,
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ width: 6, height: 6, backgroundColor: ACCENT }} />
          ))}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          bottom: 340,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: FLOOR_COLOR,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 36,
          backgroundColor: '#000',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 36,
          backgroundColor: '#000',
          pointerEvents: 'none',
        }}
      />
    </>
  );
};

const ShortPart1Outbreak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const glow = interpolate(Math.sin(frame / 10), [-1, 1], [0.55, 1]);
  const glowDriftX = Math.sin(frame / 20) * 18;
  const shadowGrow = spring({ frame: Math.max(0, frame - 25), fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: `calc(50% + ${glowDriftX}px)`,
          transform: 'translateX(-50%)',
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${ACCENT}32 0%, transparent 70%)`,
          opacity: glow,
          pointerEvents: 'none',
        }}
      />

      <ShortHudAndBars
        day={1}
        caption="The siren hits before dawn."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div style={{ position: 'absolute', bottom: 342, left: 320 }}>
        <VerticalCharacter variant="hero" frame={frame} browMood="worried" leanAngle={-3} />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 342,
          left: 560,
          transform: `scale(${1.15 + shadowGrow * 0.16})`,
          transformOrigin: 'bottom center',
        }}
      >
        <VerticalCharacter variant="shadow" frame={frame} browMood="tense" leanAngle={5} />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 660,
          left: 540,
          color: ACCENT,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        They are outside.
      </div>
    </AbsoluteFill>
  );
};

const ShortPart2CrowbarAndReps: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const rep = Math.min(5, Math.floor(frame / 60) + 1);
  const localRepFrame = frame % 60;
  const repScale = interpolate(localRepFrame, [0, 8, 25], [1.3, 1.0, 0.96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const squashX = interpolate(localRepFrame, [0, 10, 22], [1.15, 0.91, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const effortLean = interpolate(localRepFrame, [0, 14, 30, 60], [6, -4, 5, 2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${HERO_COLOR}2c 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <ShortHudAndBars
        day={5}
        caption="One steel crowbar stays in hand."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div
        style={{
          position: 'absolute',
          top: 265,
          right: 84,
          color: ACCENT,
          fontSize: 52,
          fontWeight: 800,
          transform: `scale(${repScale})`,
        }}
      >
        REP {rep}
      </div>

      <div style={{ position: 'absolute', bottom: 342, left: 430 }}>
        <VerticalCharacter
          variant="hero"
          frame={frame}
          browMood="determined"
          squashX={squashX}
          squashY={2 - squashX}
          stridePhase={frame * 0.35}
          hasCrowbar
          leanAngle={effortLean}
        />
      </div>
    </AbsoluteFill>
  );
};

const ShortPart3RunAndOutlast: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const runDistance = frame * 7;
  const cityOffset = runDistance % 540;
  const hitFrame = 120;
  const sinceHit = frame - hitFrame;
  const flash =
    sinceHit >= 0 && sinceHit <= 10
      ? interpolate(sinceHit, [0, 3, 10], [0.65, 0.2, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;
  const runLean = 8 + Math.sin(frame * 0.45) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <div
        style={{
          position: 'absolute',
          bottom: 342,
          left: -cityOffset,
          width: 2160,
          height: 300,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 36,
          opacity: 0.24,
          pointerEvents: 'none',
        }}
      >
        {[140, 220, 110, 250, 160, 190, 130, 230, 150, 200].map((h, idx) => (
          <div
            key={idx}
            style={{
              width: 100,
              height: h,
              backgroundColor: '#0f1622',
              borderTop: `1.5px solid ${PROP_STROKE}`,
            }}
          />
        ))}
      </div>

      <ShortHudAndBars
        day={30}
        caption="OUTLAST — keep moving in the dark."
        frame={frame}
        durationInFrames={durationInFrames}
        scrollOffset={runDistance}
      />

      <div style={{ position: 'absolute', bottom: 342, left: 430 }}>
        <VerticalCharacter
          variant="hero"
          frame={frame}
          browMood="determined"
          stridePhase={frame * 0.45}
          hasCrowbar
          leanAngle={runLean}
        />
      </div>

      {flash > 0 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#fffbeb',
            opacity: flash,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const VerticalShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK }}>
      <ProceduralSfx />

      <Sequence from={0} durationInFrames={300}>
        <ShortPart1Outbreak />
      </Sequence>

      <Sequence from={300} durationInFrames={300}>
        <ShortPart2CrowbarAndReps />
      </Sequence>

      <Sequence from={600} durationInFrames={300}>
        <ShortPart3RunAndOutlast />
      </Sequence>
    </AbsoluteFill>
  );
};
