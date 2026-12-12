import React, { useEffect, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Pure code-synthesized Web Audio sound effects (zero external or stock audio files)
 * so cues remain original and safe for YouTube.
 */
export const ProceduralSfx: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctxRef = useRef<AudioContext | null>(null);
  const lastFrameRef = useRef<number>(-1);

  useEffect(() => {
    if (frame === lastFrameRef.current) return;
    lastFrameRef.current = frame;

    const stepInterval = Math.max(1, Math.round(fps / 2));
    if (frame % stepInterval !== 0 || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }

    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => undefined);
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const isAccentBeat = frame >= 100 && frame < 200;

    osc.type = isAccentBeat ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(isAccentBeat ? 165 : 110, ctx.currentTime);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
  }, [frame, fps]);

  return null;
};
