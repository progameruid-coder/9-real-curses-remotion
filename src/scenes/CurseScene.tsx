import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CurseData } from "../data/curses";
import { MuseumBackground } from "../components/MuseumBackground";
import { Character } from "../components/Character";
import { MechanismRoom } from "../components/MechanismRoom";
import {
  BottomVignette,
  CurseTypography,
  FONT_BODY,
  WhipPanFlash,
} from "../components/CinematicOverlay";

interface CurseSceneProps {
  curse: CurseData;
}

const ACT_1_END = 125;
const TOTAL_SCENE_FRAMES = 255;

export const CurseScene: React.FC<CurseSceneProps> = ({ curse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isAct1 = frame < ACT_1_END;
  const actFrame = isAct1 ? frame : frame - ACT_1_END;

  const museumPanX = -140 - ((curse.index - 1) % 3) * 860 - frame * 0.65;
  const cameraZoom = interpolate(frame, [0, ACT_1_END], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const charPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 105 },
  });

  const midWhip = interpolate(frame, [ACT_1_END - 8, ACT_1_END + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endWhip = interpolate(
    frame,
    [TOTAL_SCENE_FRAMES - 10, TOTAL_SCENE_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Beri ruang ekstra atas khusus karakter berpayung atau bertubuh raksasa
  const charScale = curse.id === "water-allergy" ? 1.52 : 1.6;
  const charTop = curse.id === "water-allergy" ? 315 : 275;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#08080D" }}>
      {isAct1 ? (
        <>
          <MuseumBackground
            frame={frame + curse.index * 45}
            panX={museumPanX}
            scale={cameraZoom}
          />

          {/* Sorotan lampu museum dari atas ke karakter */}
          <AbsoluteFill
            style={{
              pointerEvents: "none",
              background: `radial-gradient(ellipse 46% 58% at 50% 40%, ${curse.accent}38 0%, rgba(12, 10, 14, 0.2) 56%, rgba(5, 5, 8, 0.72) 100%)`,
            }}
          />

          {/* Karakter Utama */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              paddingTop: charTop,
              transform: `scale(${0.92 + charPop * 0.08 + frame * 0.0004}) translateY(${(1 - charPop) * 28}px)`,
            }}
          >
            <Character
              id={curse.id}
              frame={frame}
              scale={charScale}
              uid={`scene-${curse.index}`}
            />
          </div>
        </>
      ) : (
        <>
          <MechanismRoom curse={curse} actFrame={actFrame} />

          {/* Label sudut kiri atas pada Babak 2 */}
          <div
            style={{
              position: "absolute",
              top: 54,
              left: 42,
              zIndex: 30,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(8, 8, 14, 0.68)",
              border: `1px solid ${curse.accent}77`,
              fontFamily: FONT_BODY,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: curse.accent,
            }}
          >
            0{curse.index} / 09 • ANALISIS MEDIS
          </div>
        </>
      )}

      <BottomVignette strength={isAct1 ? 1.0 : 0.96} />

      <CurseTypography
        curse={curse}
        act={isAct1 ? 1 : 2}
        actFrame={actFrame}
      />

      <WhipPanFlash progress={midWhip} />
      <WhipPanFlash progress={endWhip} />
    </AbsoluteFill>
  );
};
