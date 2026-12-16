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

  const bgPanX = interpolate(frame, [0, 180], [0, -1450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const paradeX = interpolate(frame, [0, 180], [260, -2580], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titlePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const subOpacity = interpolate(frame, [6, 20], [0, 1], {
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
            "radial-gradient(ellipse at 50% 38%, rgba(255, 206, 130, 0.18) 0%, rgba(0, 0, 0, 0) 62%)",
        }}
      />

      {/* Parade 9 Karakter Berjalan */}
      <div
        style={{
          position: "absolute",
          top: 375,
          left: 0,
          display: "flex",
          alignItems: "flex-end",
          gap: 44,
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
              width: 310,
            }}
          >
            {/* Plakat nama di atas kepala */}
            <div
              style={{
                marginBottom: 16,
                padding: "8px 20px",
                borderRadius: 8,
                background: "rgba(12, 10, 14, 0.9)",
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
              scale={1.22}
              walking
              uid={`intro-${curse.index}`}
            />
          </div>
        ))}
      </div>

      <BottomVignette strength={1.08} />

      {/* Judul Utama */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 155,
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
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 5,
            color: "#FDE68A",
            marginBottom: 14,
            padding: "6px 20px",
            borderRadius: 999,
            background: "rgba(245, 185, 113, 0.14)",
            border: "1px solid rgba(253, 230, 138, 0.45)",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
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
              "0 0 42px rgba(245, 185, 113, 0.78), 0 8px 28px rgba(0,0,0,0.98)",
            transform: `translateY(${(1 - titlePop) * 36}px) scale(${0.92 + titlePop * 0.08})`,
          }}
        >
          9 KUTUKAN NYATA
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_BODY,
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.42,
            color: "#FFFFFF",
            textShadow: "0 4px 18px rgba(0,0,0,0.95)",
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
