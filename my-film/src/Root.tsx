import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import { VerticalShort } from './VerticalShort';
import { ThumbnailCard } from './ThumbnailCard';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MainVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VerticalShort"
        component={VerticalShort}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Thumbnail1"
        component={ThumbnailCard}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          badge: 'DAY 01',
          headline: 'SILENT GRIND',
          accent: '#38bdf8',
          mood: 'focus',
        }}
      />
      <Composition
        id="Thumbnail2"
        component={ThumbnailCard}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          badge: 'INNER VOICE',
          headline: 'DO NOT BLINK',
          accent: '#f97316',
          mood: 'pressure',
        }}
      />
      <Composition
        id="Thumbnail3"
        component={ThumbnailCard}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          badge: 'FINAL ACT',
          headline: 'BUILT IN DARK',
          accent: '#a855f7',
          mood: 'resolve',
        }}
      />
    </>
  );
};
