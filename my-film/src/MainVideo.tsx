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

const WobblyCrate: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
}> = ({ x, y, width = 92, height = 74 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M 2 3 L ${width - 2} 1 L ${width - 3} ${height - 2} L 1 ${height - 1} Z`}
        fill="#0f141d"
        stroke={PROP_STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d={`M 4 ${height * 0.45} L ${width - 4} ${height * 0.48}`}
        stroke={PROP_STROKE}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d={`M 4 3 L ${width - 3} ${height - 2}`}
        stroke={PROP_STROKE}
        strokeWidth="2"
        strokeOpacity="0.55"
      />
    </g>
  );
};

const LightFixture: React.FC<{
  kind: 'streetlight' | 'phone' | 'moon' | 'spotlight' | 'lantern';
  glowOpacity: number;
  driftX?: number;
  driftY?: number;
}> = ({ kind, glowOpacity, driftX = 0, driftY = 0 }) => {
  if (kind === 'moon') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 96 + driftY,
          right: 240 - driftX,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -290,
            top: -290,
            width: 680,
            height: 680,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${HERO_COLOR}33 0%, transparent 70%)`,
            opacity: glowOpacity,
          }}
        />
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle
            cx="55"
            cy="55"
            r="34"
            fill="#e2e8f0"
            stroke={PROP_STROKE}
            strokeWidth="2.5"
          />
        </svg>
      </div>
    );
  }

  if (kind === 'phone') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 270 + driftY,
          left: 690 + driftX,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -270,
            top: -270,
            width: 580,
            height: 580,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}36 0%, transparent 70%)`,
            opacity: glowOpacity,
          }}
        />
        <svg width="64" height="96" viewBox="0 0 64 96">
          <rect
            x="12"
            y="8"
            width="40"
            height="78"
            rx="7"
            fill="#0f172a"
            stroke={PROP_STROKE}
            strokeWidth="3"
          />
          <rect x="18" y="16" width="28" height="58" rx="3" fill={ACCENT} opacity="0.85" />
        </svg>
      </div>
    );
  }

  if (kind === 'spotlight') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 56 + driftY,
          left: '50%',
          transform: `translateX(calc(-50% + ${driftX}px))`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -420,
            top: -60,
            width: 840,
            height: 760,
            background: `radial-gradient(ellipse at top, ${ACCENT}3c 0%, transparent 72%)`,
            opacity: glowOpacity,
          }}
        />
        <svg width="140" height="70" viewBox="0 0 140 70">
          <path
            d="M 28 14 L 112 14 L 94 48 L 46 48 Z"
            fill="#1e293b"
            stroke={PROP_STROKE}
            strokeWidth="3"
          />
        </svg>
      </div>
    );
  }

  if (kind === 'lantern') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 235 + driftY,
          left: 430 + driftX,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -280,
            top: -280,
            width: 640,
            height: 640,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}35 0%, transparent 70%)`,
            opacity: glowOpacity,
          }}
        />
        <svg width="84" height="116" viewBox="0 0 84 116">
          <path d="M 42 8 L 42 28" stroke={PROP_STROKE} strokeWidth="3" />
          <path
            d="M 24 34 L 60 34 L 68 88 L 16 88 Z"
            fill="#111827"
            stroke={PROP_STROKE}
            strokeWidth="3"
          />
          <rect x="28" y="44" width="28" height="32" rx="6" fill={ACCENT} opacity="0.8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 92 + driftY,
        left: 320 + driftX,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: -260,
          top: -220,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${HERO_COLOR}30 0%, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />
      <svg width="220" height="240" viewBox="0 0 220 240">
        <path
          d="M 36 220 L 36 28 L 154 28 L 172 52"
          fill="none"
          stroke={PROP_STROKE}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse cx="164" cy="56" rx="18" ry="7" fill="#e2e8f0" opacity="0.9" />
      </svg>
    </div>
  );
};

interface CharacterRigProps {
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

const CharacterRig: React.FC<CharacterRigProps> = ({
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
  const crouchOffsetY = crouched ? 26 : 0;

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
  } else if (browMood === 'calm') {
    leftBrow = 'M 55 61 L 78 61';
    rightBrow = 'M 121 61 L 98 61';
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
            rotation={browMood === 'determined' ? -28 : -10}
            scale={0.85}
          />
        ) : null}
      </svg>
    </div>
  );
};

const NarratorLine: React.FC<{ text: string; frame: number; durationInFrames: number }> = ({
  text,
  frame,
  durationInFrames,
}) => {
  const opacity = interpolate(
    frame,
    [0, 18, Math.max(20, durationInFrames - 28), durationInFrames - 8],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#f8fafc',
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: 0.4,
        opacity,
        textAlign: 'center',
        maxWidth: 960,
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};

const DayBadge: React.FC<{ day: number }> = ({ day }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 50,
        left: 64,
        padding: '6px 14px',
        borderRadius: 6,
        border: `1.5px solid ${PROP_STROKE}`,
        backgroundColor: '#0b0f17cc',
        color: '#f8fafc',
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: 1.5,
        pointerEvents: 'none',
      }}
    >
      DAY {String(day).padStart(2, '0')}
    </div>
  );
};

const FloorAndBars: React.FC<{ scrollOffset?: number }> = ({ scrollOffset = 0 }) => {
  const tickShift = scrollOffset % 180;
  return (
    <>
      {scrollOffset > 0 ? (
        <div
          style={{
            position: 'absolute',
            bottom: 102,
            left: -tickShift,
            width: 2400,
            height: 6,
            display: 'flex',
            gap: 174,
            opacity: 0.45,
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: 6,
                backgroundColor: ACCENT,
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          bottom: 112,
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
          height: 26,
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
          height: 26,
          backgroundColor: '#000',
          pointerEvents: 'none',
        }}
      />
    </>
  );
};

const ScrollingCity: React.FC<{ frame: number; speed: number }> = ({ frame, speed }) => {
  const offset = (frame * speed) % 640;
  const blocks = [140, 220, 110, 260, 165, 195, 130, 240, 155, 210];
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 114,
        left: -offset,
        width: 3200,
        height: 280,
        display: 'flex',
        alignItems: 'flex-end',
        gap: 44,
        opacity: 0.24,
        pointerEvents: 'none',
      }}
    >
      {blocks.concat(blocks).map((h, idx) => (
        <div
          key={idx}
          style={{
            width: 116,
            height: h,
            backgroundColor: '#0f1622',
            borderTop: `1.5px solid ${PROP_STROKE}`,
            borderLeft: `1.5px solid ${PROP_STROKE}55`,
            borderRight: `1.5px solid ${PROP_STROKE}55`,
          }}
        />
      ))}
    </div>
  );
};

const Scene1Siren: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const glow = interpolate(Math.sin(frame / 14), [-1, 1], [0.55, 0.95]);
  const lightDriftX = Math.sin(frame / 28) * 14;
  const lightDriftY = Math.cos(frame / 22) * 5;
  const shuffleOffset = Math.sin(frame / 16) * 24;
  const secondStalkerOffset = Math.cos(frame / 19) * 20;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <LightFixture kind="streetlight" glowOpacity={glow} driftX={lightDriftX} driftY={lightDriftY} />
      <DayBadge day={1} />
      <NarratorLine
        text="What if the quiet started with a siren?"
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div
        style={{
          position: 'absolute',
          bottom: 114,
          right: 260 + shuffleOffset,
          opacity: 0.35,
          transform: 'scale(0.82)',
          transformOrigin: 'bottom center',
        }}
      >
        <CharacterRig
          variant="shadow"
          frame={frame}
          browMood="tense"
          stridePhase={frame * 0.14}
          leanAngle={6}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 114,
          right: 120 + secondStalkerOffset,
          opacity: 0.22,
          transform: 'scale(0.72)',
          transformOrigin: 'bottom center',
        }}
      >
        <CharacterRig
          variant="shadow"
          frame={frame + 12}
          browMood="tense"
          stridePhase={frame * 0.12 + 1.2}
          leanAngle={8}
        />
      </div>

      <div style={{ position: 'absolute', bottom: 114, left: 720 }}>
        <CharacterRig variant="hero" frame={frame} browMood="tense" leanAngle={-2} />
      </div>

      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene2PhonePanic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pushIn = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glow = interpolate(Math.sin(frame / 9), [-1, 1], [0.55, 1]);
  const lightDriftY = Math.sin(frame / 18) * 6;
  const shadowEnter = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', transform: `scale(${pushIn})` }}>
        <LightFixture kind="phone" glowOpacity={glow} driftY={lightDriftY} />

        <svg
          width="120"
          height="100"
          viewBox="0 0 120 100"
          style={{ position: 'absolute', bottom: 114, left: 560 }}
        >
          <WobblyCrate x={12} y={18} width={92} height={76} />
        </svg>

        <div style={{ position: 'absolute', bottom: 114, left: 740 }}>
          <CharacterRig variant="hero" frame={frame} browMood="worried" leanAngle={-4} />
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 114,
            left: 940,
            transform: `scale(${1.18 + shadowEnter * 0.12})`,
            transformOrigin: 'bottom center',
          }}
        >
          <CharacterRig variant="shadow" frame={frame} browMood="tense" leanAngle={5} />
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 390,
            left: 1120,
            color: ACCENT,
            fontSize: 25,
            fontWeight: 700,
            opacity: interpolate(frame, [25, 50], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          They are already outside.
        </div>
      </div>

      <DayBadge day={1} />
      <NarratorLine
        text="Panic makes every shadow feel twice as tall."
        frame={frame}
        durationInFrames={durationInFrames}
      />
      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene3CrowbarCloseUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const isCloseUp = frame < 180;
  const glow = interpolate(Math.sin(frame / 12), [-1, 1], [0.65, 1]);
  const moonDriftX = Math.sin(frame / 30) * 12;

  if (isCloseUp) {
    const itemScale = interpolate(frame, [0, 180], [0.96, 1.06], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const crowbarRock = Math.sin(frame / 14) * 3.5;

    return (
      <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
        <LightFixture kind="moon" glowOpacity={glow} driftX={moonDriftX} />
        <DayBadge day={2} />
        <NarratorLine
          text="One steel crowbar stays in his hand."
          frame={frame}
          durationInFrames={durationInFrames}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `scale(${itemScale})`,
          }}
        >
          <svg width="520" height="240" viewBox="0 0 520 240">
            <ellipse cx="260" cy="186" rx="190" ry="26" fill="#0f172a" stroke={PROP_STROKE} strokeWidth="3" />
            <WobblyCrowbar x={260} y={156} rotation={-8 + crowbarRock} scale={2.1} />
          </svg>
        </div>

        <FloorAndBars />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <LightFixture kind="moon" glowOpacity={glow} driftX={moonDriftX} />
      <DayBadge day={2} />
      <NarratorLine
        text="One steel crowbar stays in his hand."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div style={{ position: 'absolute', bottom: 114, left: 820 }}>
        <CharacterRig variant="hero" frame={frame} browMood="determined" hasCrowbar leanAngle={3} />
      </div>

      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene4RepMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const shotIndex = Math.min(13, Math.floor(frame / 30));
  const localFrame = frame % 30;
  const repNumber = Math.min(5, Math.floor(frame / 75) + 1);

  const squashPulse = interpolate(localFrame, [0, 8, 18, 30], [1.16, 0.89, 1.04, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const repPop = interpolate(localFrame, [0, 6, 22], [1.35, 1.0, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const effortLean = interpolate(localFrame, [0, 12, 30], [7, -4, 4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glow = interpolate(Math.sin(frame / 8), [-1, 1], [0.55, 0.95]);
  const xPos = 660 + ((shotIndex * 55) % 240);

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <LightFixture kind="streetlight" glowOpacity={glow} driftX={Math.sin(frame / 20) * 10} />
      <DayBadge day={5} />
      <NarratorLine
        text="Every rep buys another hour of silence."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div
        style={{
          position: 'absolute',
          top: 120,
          right: 140,
          color: ACCENT,
          fontSize: 54,
          fontWeight: 800,
          transform: `scale(${repPop})`,
          pointerEvents: 'none',
        }}
      >
        REP {repNumber}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 375,
          left: xPos + 210,
          color: ACCENT,
          fontSize: 24,
          fontWeight: 700,
        }}
      >
        It will not hold.
      </div>

      <div style={{ position: 'absolute', bottom: 114, left: xPos }}>
        <CharacterRig
          variant="hero"
          frame={frame}
          browMood="determined"
          squashX={squashPulse}
          squashY={2 - squashPulse}
          stridePhase={frame * 0.35}
          hasCrowbar
          leanAngle={effortLean}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 114,
          left: xPos + 150,
          transform: 'scale(1.22)',
          transformOrigin: 'bottom center',
        }}
      >
        <CharacterRig variant="shadow" frame={frame} browMood="tense" leanAngle={5} />
      </div>

      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene5ImpactHit: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const hitFrame = 70;
  const sinceHit = frame - hitFrame;
  const flashOpacity =
    sinceHit >= 0 && sinceHit <= 12
      ? interpolate(sinceHit, [0, 3, 12], [0.75, 0.25, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const knockbackX =
    sinceHit >= 0
      ? interpolate(sinceHit, [0, 12, 60], [0, -95, -75], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const squashX =
    sinceHit >= 0 && sinceHit <= 18
      ? interpolate(sinceHit, [0, 6, 18], [1.28, 0.88, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const recoilLean =
    sinceHit >= 0 && sinceHit <= 24
      ? interpolate(sinceHit, [0, 8, 24], [0, -14, -5], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const showSpeedLines = sinceHit >= 0 && sinceHit <= 36;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <LightFixture kind="spotlight" glowOpacity={0.9} driftX={Math.sin(frame / 16) * 8} />
      <DayBadge day={11} />
      <NarratorLine
        text="One hard hit tests everything you built."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      {showSpeedLines ? (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {[260, 340, 420, 500, 580, 660, 740].map((yLine, idx) => (
            <line
              key={idx}
              x1={1150 + (idx % 3) * 70}
              y1={yLine}
              x2={320 + (idx % 2) * 90}
              y2={yLine}
              stroke={ACCENT}
              strokeWidth={idx % 2 === 0 ? '3' : '2'}
              strokeOpacity="0.7"
            />
          ))}
        </svg>
      ) : null}

      <div style={{ position: 'absolute', bottom: 114, left: 740 + knockbackX }}>
        <CharacterRig
          variant="hero"
          frame={frame}
          browMood="worried"
          squashX={squashX}
          squashY={2 - squashX}
          hasCrowbar
          leanAngle={recoilLean}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 114,
          left: 960,
          transform: 'scale(1.36)',
          transformOrigin: 'bottom center',
        }}
      >
        <CharacterRig variant="shadow" frame={frame} browMood="tense" leanAngle={7} />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 430,
          left: 1160,
          color: ACCENT,
          fontSize: 25,
          fontWeight: 700,
        }}
      >
        Run or freeze.
      </div>

      {flashOpacity > 0 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#fffbeb',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene6CityRun: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const runDistance = frame * 7.5;
  const glow = interpolate(Math.sin(frame / 8), [-1, 1], [0.65, 1]);
  const forwardLean = 8 + Math.sin(frame * 0.45) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <ScrollingCity frame={frame} speed={7.5} />
      <LightFixture kind="streetlight" glowOpacity={glow} driftY={Math.sin(frame / 12) * 4} />
      <DayBadge day={19} />
      <NarratorLine
        text="Keep moving before the dark catches up."
        frame={frame}
        durationInFrames={durationInFrames}
      />

      <div style={{ position: 'absolute', bottom: 114, left: 720 }}>
        <CharacterRig
          variant="hero"
          frame={frame}
          browMood="determined"
          stridePhase={frame * 0.45}
          squashX={1.06}
          squashY={0.95}
          hasCrowbar
          leanAngle={forwardLean}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 114,
          left: 910,
          transform: 'scale(0.95)',
          transformOrigin: 'bottom center',
        }}
      >
        <CharacterRig
          variant="shadow"
          frame={frame}
          browMood="calm"
          stridePhase={frame * 0.45}
          leanAngle={forwardLean * 0.8}
        />
      </div>

      <FloorAndBars scrollOffset={runDistance} />
    </AbsoluteFill>
  );
};

const Scene7LanternWatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pushIn = interpolate(frame, [0, durationInFrames], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glow = interpolate(Math.sin(frame / 15), [-1, 1], [0.65, 0.95]);
  const lanternSway = Math.sin(frame / 22) * 7;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', transform: `scale(${pushIn})` }}>
        <LightFixture kind="lantern" glowOpacity={glow} driftX={lanternSway} driftY={Math.abs(lanternSway) * 0.35} />

        <div style={{ position: 'absolute', bottom: 114, left: 760 }}>
          <CharacterRig variant="hero" frame={frame} browMood="calm" crouched hasCrowbar leanAngle={2} />
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 114,
            left: 960,
            transform: 'scale(0.88)',
            transformOrigin: 'bottom center',
          }}
        >
          <CharacterRig variant="shadow" frame={frame} browMood="calm" leanAngle={2} />
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 325,
            left: 1120,
            color: ACCENT,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          Still breathing.
        </div>
      </div>

      <DayBadge day={28} />
      <NarratorLine
        text="Survival is won one night at a time."
        frame={frame}
        durationInFrames={durationInFrames}
      />
      <FloorAndBars />
    </AbsoluteFill>
  );
};

const Scene8FinalStandAndTitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const titleStart = 240;
  if (frame < titleStart) {
    const glow = interpolate(Math.sin(frame / 10), [-1, 1], [0.65, 1]);
    return (
      <AbsoluteFill style={{ backgroundColor: BG_DARK, fontFamily: "'Comic Neue', cursive, sans-serif" }}>
        <LightFixture kind="moon" glowOpacity={glow} driftX={Math.sin(frame / 26) * 10} />
        <DayBadge day={30} />
        <NarratorLine
          text="Still standing when dawn breaks."
          frame={frame}
          durationInFrames={titleStart}
        />

        <div style={{ position: 'absolute', bottom: 114, left: 820 }}>
          <CharacterRig
            variant="hero"
            frame={frame}
            browMood="determined"
            stridePhase={frame * 0.22}
            hasCrowbar
            leanAngle={4}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 114,
            left: 1000,
            transform: 'scale(0.85)',
            transformOrigin: 'bottom center',
          }}
        >
          <CharacterRig variant="shadow" frame={frame} browMood="calm" leanAngle={2} />
        </div>

        <FloorAndBars />
      </AbsoluteFill>
    );
  }

  const t = frame - titleStart;
  const word = 'OUTLAST';
  const typedCount = Math.min(word.length, Math.floor(t / 16) + 1);
  const typedWord = word.slice(0, typedCount);

  const waveProgress = interpolate(t, [110, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const whiteLineWidth = interpolate(t, [175, 225], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const accentLineWidth = interpolate(t, [230, 275], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeToBlack = interpolate(t, [295, durationInFrames - titleStart], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Comic Neue', cursive, sans-serif",
        opacity: fadeToBlack,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            color: '#ffffff',
            fontSize: 132,
            fontWeight: 800,
            letterSpacing: 14,
            lineHeight: 1.05,
          }}
        >
          {typedWord}
        </div>

        <svg width="540" height="28" viewBox="0 0 540 28" style={{ marginTop: 10 }}>
          <path
            d="M 10 14 Q 55 2, 100 14 T 190 14 T 280 14 T 370 14 T 460 14 T 530 14"
            fill="none"
            stroke={ACCENT}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={600 * (1 - waveProgress)}
          />
        </svg>

        <div
          style={{
            marginTop: 28,
            width: whiteLineWidth,
            height: 3,
            backgroundColor: '#ffffff',
          }}
        />

        <div
          style={{
            marginTop: 14,
            width: accentLineWidth,
            height: 4,
            backgroundColor: ACCENT,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK }}>
      <ProceduralSfx />

      <Sequence from={0} durationInFrames={420}>
        <Scene1Siren />
      </Sequence>

      <Sequence from={420} durationInFrames={360}>
        <Scene2PhonePanic />
      </Sequence>

      <Sequence from={780} durationInFrames={360}>
        <Scene3CrowbarCloseUp />
      </Sequence>

      <Sequence from={1140} durationInFrames={420}>
        <Scene4RepMontage />
      </Sequence>

      <Sequence from={1560} durationInFrames={360}>
        <Scene5ImpactHit />
      </Sequence>

      <Sequence from={1920} durationInFrames={600}>
        <Scene6CityRun />
      </Sequence>

      <Sequence from={2520} durationInFrames={420}>
        <Scene7LanternWatch />
      </Sequence>

      <Sequence from={2940} durationInFrames={660}>
        <Scene8FinalStandAndTitleCard />
      </Sequence>
    </AbsoluteFill>
  );
};
