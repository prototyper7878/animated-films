import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const ShadowCharacter: React.FC<{
  accent: string;
  frame: number;
  variant: 'protagonist' | 'shadow';
}> = ({ accent, frame, variant }) => {
  const currentFrame = useCurrentFrame() || frame;
  const { fps } = useVideoConfig();
  const squash = spring({ frame: currentFrame % 30, fps, config: { damping: 10, stiffness: 180 } });
  const scaleY = interpolate(squash, [0, 1], [0.88, 1.04]);
  const scaleX = interpolate(squash, [0, 1], [1.1, 0.96]);

  const isShadow = variant === 'shadow';
  const fill = isShadow ? '#05070a' : '#e2e8f0';
  const stroke = isShadow ? accent : '#94a3b8';
  const height = isShadow ? 250 : 200;

  return (
    <svg
      width={180}
      height={height + 40}
      viewBox="0 0 180 290"
      style={{
        transform: `scale(${scaleX}, ${scaleY})`,
        filter: isShadow ? `drop-shadow(0 0 18px ${accent}88)` : undefined,
      }}
    >
      <circle cx="90" cy="64" r="38" fill={fill} stroke={stroke} strokeWidth="4" />
      <circle cx="77" cy="60" r={isShadow ? 4 : 5} fill={isShadow ? accent : '#090d16'} />
      <circle cx="103" cy="60" r={isShadow ? 4 : 5} fill={isShadow ? accent : '#090d16'} />
      <path
        d={isShadow ? 'M76 80 Q90 72 104 80' : 'M78 80 Q90 88 102 80'}
        fill="none"
        stroke={isShadow ? accent : '#090d16'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line x1="90" y1="102" x2="90" y2="195" stroke={fill} strokeWidth="18" strokeLinecap="round" />
      <line x1="90" y1="102" x2="90" y2="195" stroke={stroke} strokeWidth="3" strokeDasharray={isShadow ? '6 4' : undefined} />
      <line x1="75" y1="195" x2="55" y2="265" stroke={fill} strokeWidth="14" strokeLinecap="round" />
      <line x1="105" y1="195" x2="125" y2="265" stroke={fill} strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
};
