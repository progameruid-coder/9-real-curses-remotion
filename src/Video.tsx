import React from "react";
import {
  AbsoluteFill,
  Sequence,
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
      {/* Pembuka: Parade di Museum */}
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <IntroParade />
      </Sequence>

      {/* Isi: Kondisi Medis 2 Babak */}
      {activeCurses.map((curse, idx) => (
        <Sequence
          key={curse.id}
          from={INTRO_DURATION + idx * CURSE_DURATION}
          durationInFrames={CURSE_DURATION}
        >
          <CurseScene curse={curse} />
        </Sequence>
      ))}

      {/* Penutup: Panggung 9 Karakter (khusus versi Main 90 detik) */}
      {!previewOnly && (
        <Sequence
          from={INTRO_DURATION + CURSES.length * CURSE_DURATION}
          durationInFrames={OUTRO_DURATION}
        >
          <OutroSpotlight />
        </Sequence>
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
