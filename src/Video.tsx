import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CURSES } from "./data/curses";
import { IntroParade } from "./scenes/IntroParade";
import { CurseScene } from "./scenes/CurseScene";
import { OutroSpotlight } from "./scenes/OutroSpotlight";
import { Watermark } from "./components/CinematicOverlay";

export const INTRO_DURATION = 180;
export const CURSE_DURATION = 255;
export const OUTRO_DURATION = 225;

const DocumentaryVideo: React.FC<{ previewOnly: boolean }> = ({
  previewOnly,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const activeCurses = previewOnly ? [CURSES[0]] : CURSES;
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#050508" }}>
      {/* BGM Dokumenter Gelap (loop mulus + fade in/out) */}
      <Audio
        src={staticFile("audio/bgm.wav")}
        loop
        volume={(f) =>
          interpolate(
            f,
            [0, 24, Math.max(25, durationInFrames - 36), durationInFrames],
            [0, 0.52, 0.52, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          )
        }
      />

      {/* SFX Pembuka */}
      <Sequence from={12} durationInFrames={50}>
        <Audio src={staticFile("audio/boom.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={INTRO_DURATION - 16} durationInFrames={30}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.52} />
      </Sequence>

      {/* Pembuka: Parade di Museum */}
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <IntroParade />
      </Sequence>

      {/* Isi: Kondisi Medis 2 Babak + SFX sinkron */}
      {activeCurses.map((curse, idx) => {
        const sceneStart = INTRO_DURATION + idx * CURSE_DURATION;
        return (
          <React.Fragment key={curse.id}>
            <Sequence from={sceneStart} durationInFrames={CURSE_DURATION}>
              <CurseScene curse={curse} />
            </Sequence>

            {/* Boom saat karakter kondisi muncul */}
            <Sequence from={sceneStart} durationInFrames={50}>
              <Audio src={staticFile("audio/boom.wav")} volume={0.48} />
            </Sequence>

            {/* Whoosh transisi Babak 1 -> Babak 2 */}
            <Sequence from={sceneStart + 115} durationInFrames={30}>
              <Audio src={staticFile("audio/whoosh.wav")} volume={0.54} />
            </Sequence>

            {/* Pulse halus saat diagram medis Babak 2 terbuka */}
            <Sequence from={sceneStart + 125} durationInFrames={20}>
              <Audio src={staticFile("audio/tick.wav")} volume={0.34} />
            </Sequence>

            {/* Whoosh penutup adegan */}
            <Sequence
              from={sceneStart + CURSE_DURATION - 14}
              durationInFrames={30}
            >
              <Audio src={staticFile("audio/whoosh.wav")} volume={0.46} />
            </Sequence>
          </React.Fragment>
        );
      })}

      {/* Penutup: Panggung 9 Karakter (khusus versi Main 90 detik) */}
      {!previewOnly && (
        <>
          <Sequence
            from={INTRO_DURATION + CURSES.length * CURSE_DURATION}
            durationInFrames={OUTRO_DURATION}
          >
            <OutroSpotlight />
          </Sequence>
          <Sequence
            from={INTRO_DURATION + CURSES.length * CURSE_DURATION}
            durationInFrames={55}
          >
            <Audio src={staticFile("audio/boom.wav")} volume={0.58} />
          </Sequence>
        </>
      )}

      {/* Watermark @dysesat konsisten di kanan atas */}
      <Watermark />

      {/* Garis progress tipis di bawah layar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 6,
          background: "rgba(255, 255, 255, 0.14)",
          zIndex: 55,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: "linear-gradient(90deg, #F5B971, #FDE68A)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const PreviewVideo: React.FC = () => <DocumentaryVideo previewOnly />;
export const MainVideo: React.FC = () => (
  <DocumentaryVideo previewOnly={false} />
);
