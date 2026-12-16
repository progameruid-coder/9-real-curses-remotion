import React from "react";
import { Composition } from "remotion";
import {
  CURSE_DURATION,
  INTRO_DURATION,
  MainVideo,
  OUTRO_DURATION,
  PreviewVideo,
} from "./Video";
import { CURSES } from "./data/curses";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Preview"
        component={PreviewVideo}
        durationInFrames={INTRO_DURATION + CURSE_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={
          INTRO_DURATION + CURSES.length * CURSE_DURATION + OUTRO_DURATION
        }
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
