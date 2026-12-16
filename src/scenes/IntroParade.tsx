import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CURSES, WATERMARK_HANDLE } from "../data/curses";
import { MuseumBackground } from "../components/MuseumBackground";
import { Character } from "../components/Character";
import {
  BottomVignette,
  FONT_BODY,
  FONT_DISPLAY,
  WhipPanFlash,
} from "../components/CinematicOverlay";

export const IntroParade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Kamera panning menyusuri lorong museum
  const bgPanX = interpolate(frame, [0, 180], [0, -1450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Barisan 9 karakter berjalan melintasi layar
  const paradeX = interpolate(frame, [0, 180], [260, -2580], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titlePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const subOpacity = interpolate(frame, [26, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroFlash = interpolate(frame, [166, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0D0907" }}>
      <MuseumBackground frame={frame} panX={bgPanX} scale={1.06} dimTop />

      {/* Sorotan lampu hangat di atas lorong */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(255, 206, 130, 0.16) 0%, rgba(0, 0, 0, 0) 62%)",
        }}
      />

      {/* Parade 9 Karakter Berjalan */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 0,
          display: "flex",
          alignItems: "flex-end",
          gap: 48,
          transform: `translateX(${paradeX}px)`,
        }}
      >
        {CURSES.map((curse) => (
          <div
            key={curse.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: 320,
            }}
          >
            {/* Plakat nama di atas kepala */}
            <div
              style={{
                marginBottom: 18,
                padding: "8px 20px",
                borderRadius: 8,
                background: "rgba(12, 10, 14, 0.86)",
                border: `2px solid ${curse.accent}`,
                boxShadow: `0 0 18px ${curse.accent}55`,
                fontFamily: FONT_BODY,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 2.5,
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              0{curse.index} • {curse.badgeLabel}
            </div>

            <Character
              id={curse.id}
              frame={frame + curse.index * 9}
              scale={1.32}
              walking
              uid={`intro-${curse.index}`}
            />
          </div>
        ))}
      </div>

      <BottomVignette strength={1.05} />

      {/* Judul Utama */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 160,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 6,
            color: "#F5B971",
            marginBottom: 14,
            opacity: subOpacity,
          }}
        >
          DOKUMENTER MEDIS • {WATERMARK_HANDLE}
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 126,
            lineHeight: 0.98,
            letterSpacing: 3,
            color: "#FFFFFF",
            textShadow:
              "0 0 42px rgba(245, 185, 113, 0.72), 0 8px 28px rgba(0,0,0,0.95)",
            transform: `translateY(${(1 - titlePop) * 40}px) scale(${0.92 + titlePop * 0.08})`,
          }}
        >
          9 KUTUKAN NYATA
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_BODY,
            fontSize: 33,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#E2E8F0",
            maxWidth: 880,
            opacity: subOpacity,
          }}
        >
          Sembilan kondisi medis paling langka yang benar-benar dialami manusia.
        </div>
      </div>

      <WhipPanFlash progress={outroFlash} />
    </AbsoluteFill>
  );
};
