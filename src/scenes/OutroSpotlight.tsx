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
} from "../components/CinematicOverlay";

export const OutroSpotlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 225], [1.1, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titlePop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const ctaOpacity = interpolate(frame, [30, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [202, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const backRow = CURSES.slice(0, 5);
  const frontRow = CURSES.slice(5, 9);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#080608" }}>
      <MuseumBackground frame={frame} panX={-920} scale={zoomOut} dimTop />

      {/* Sorotan panggung melingkar */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 68% 55% at 50% 42%, rgba(245, 185, 113, 0.24) 0%, rgba(8, 6, 10, 0.55) 68%, rgba(4, 4, 6, 0.92) 100%)",
        }}
      />

      {/* Barisan 9 Karakter (2 tingkat agar semua terlihat jelas) */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${zoomOut})`,
        }}
      >
        {/* Baris belakang (5 karakter) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            marginBottom: -220,
            opacity: 0.92,
          }}
        >
          {backRow.map((c, idx) => (
            <div key={c.id} style={{ margin: "0 -54px" }}>
              <Character
                id={c.id}
                frame={frame + idx * 11}
                scale={0.86}
                uid={`outro-b-${c.index}`}
              />
            </div>
          ))}
        </div>

        {/* Baris depan (4 karakter) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            zIndex: 5,
          }}
        >
          {frontRow.map((c, idx) => (
            <div key={c.id} style={{ margin: "0 -44px" }}>
              <Character
                id={c.id}
                frame={frame + idx * 13}
                scale={0.98}
                uid={`outro-f-${c.index}`}
              />
            </div>
          ))}
        </div>
      </div>

      <BottomVignette strength={1.08} />

      {/* Teks Penutup & CTA @dysesat */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 148,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 102,
            lineHeight: 1.02,
            letterSpacing: 2.5,
            color: "#FFFFFF",
            textShadow:
              "0 0 36px rgba(245, 185, 113, 0.7), 0 6px 24px rgba(0,0,0,0.95)",
            transform: `translateY(${(1 - titlePop) * 28}px)`,
          }}
        >
          MANA YANG PALING GILA?
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#E2E8F0",
            maxWidth: 860,
            opacity: ctaOpacity,
          }}
        >
          Tulis di kolom komentar kondisi medis mana yang baru kamu tahu hari ini.
        </div>

        <div
          style={{
            marginTop: 28,
            padding: "14px 36px",
            borderRadius: 999,
            background: "rgba(245, 185, 113, 0.16)",
            border: "2px solid #F5B971",
            boxShadow: "0 0 28px rgba(245, 185, 113, 0.35)",
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
            color: "#FDE68A",
            opacity: ctaOpacity,
          }}
        >
          FOLLOW {WATERMARK_HANDLE}
        </div>
      </div>

      {/* Fade halus ke gelap di akhir video */}
      <AbsoluteFill
        style={{
          backgroundColor: "#000000",
          opacity: fadeOut,
          pointerEvents: "none",
          zIndex: 60,
        }}
      />
    </AbsoluteFill>
  );
};
