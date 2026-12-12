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
        durationInFrames={3600}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VerticalShort"
        component={VerticalShort}
        durationInFrames={900}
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
          badge: 'DAY 30',
          headline: 'OUTLAST',
          accent: '#f59e0b',
          mood: 'survival',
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
          badge: 'APOCALYPSE',
          headline: 'DON’T FREEZE',
          accent: '#f59e0b',
          mood: 'tension',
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
          badge: 'DAY 11',
          headline: 'ONE HIT',
          accent: '#f59e0b',
          mood: 'impact',
        }}
      />
    </>
  );
};
