import React from "react";
import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { CurseData, WATERMARK_HANDLE } from "../data/curses";

const { fontFamily: antonFont } = loadAnton();
const { fontFamily: interFont } = loadInter();
const { fontFamily: playfairFont } = loadPlayfair();

export const FONT_DISPLAY = antonFont;
export const FONT_BODY = interFont;
export const FONT_SERIF = playfairFont;

export const Watermark: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 54,
        right: 42,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 18px",
        borderRadius: 999,
        background: "rgba(8, 8, 12, 0.52)",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.35)",
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#F5B971",
          boxShadow: "0 0 8px #F5B971",
        }}
      />
      <span
        style={{
          fontFamily: FONT_BODY,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: "rgba(255, 255, 255, 0.88)",
        }}
      >
        {WATERMARK_HANDLE}
      </span>
    </div>
  );
};

export const BottomVignette: React.FC<{ strength?: number }> = ({
  strength = 1,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `linear-gradient(
          to top,
          rgba(5, 5, 8, ${0.98 * strength}) 0%,
          rgba(5, 5, 8, ${0.96 * strength}) 22%,
          rgba(5, 5, 8, ${0.82 * strength}) 36%,
          rgba(5, 5, 8, ${0.28 * strength}) 52%,
          rgba(5, 5, 8, 0) 68%
        )`,
      }}
    />
  );
};

const DividerLabel: React.FC<{ text: string; color: string }> = ({
  text,
  color,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 14,
      marginTop: 14,
      marginBottom: 8,
    }}
  >
    <div style={{ width: 52, height: 2, background: `${color}88` }} />
    <span
      style={{
        fontFamily: FONT_BODY,
        fontSize: 21,
        fontWeight: 800,
        letterSpacing: 4,
        color,
        textTransform: "uppercase",
      }}
    >
      {text}
    </span>
    <div style={{ width: 52, height: 2, background: `${color}88` }} />
  </div>
);

export const CurseTypography: React.FC<{
  curse: CurseData;
  act: 1 | 2;
  actFrame: number;
}> = ({ curse, act, actFrame }) => {
  const { fps } = useVideoConfig();

  const titlePop = spring({
    frame: actFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const bodyOpacity = interpolate(actFrame, [6, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cureOpacity = interpolate(actFrame, [32, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSize = curse.title.length > 15 ? 92 : 108;

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        bottom: 135,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        zIndex: 20,
      }}
    >
      {act === 1 && (
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 5,
            color: curse.accent,
            marginBottom: 10,
            opacity: interpolate(actFrame, [0, 14], [0, 0.95], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          KUTUKAN 0{curse.index} / 09 • {curse.medicalName}
        </div>
      )}

      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: titleSize,
          lineHeight: 1.02,
          letterSpacing: 2,
          color: "#FFFFFF",
          textTransform: "uppercase",
          textShadow: `0 0 36px ${curse.accent}99, 0 0 12px ${curse.accent}66, 0 6px 24px rgba(0,0,0,0.95)`,
          transform: `translateY(${(1 - titlePop) * 28}px) scale(${0.95 + titlePop * 0.05})`,
        }}
      >
        {curse.title}
      </div>

      {act === 1 ? (
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_BODY,
            fontSize: 33,
            fontWeight: 500,
            lineHeight: 1.42,
            color: "#EAECEF",
            maxWidth: 920,
            opacity: bodyOpacity,
          }}
        >
          <div>{curse.factLine1}</div>
          <div style={{ marginTop: 6, color: "#CBD5E1" }}>{curse.factLine2}</div>
        </div>
      ) : (
        <div style={{ width: "100%", maxWidth: 920, marginTop: 8 }}>
          <div style={{ opacity: bodyOpacity }}>
            <DividerLabel text="PENYEBABNYA" color={curse.accent} />
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.38,
                color: "#F1F5F9",
              }}
            >
              {curse.causeText}
            </div>
          </div>

          <div style={{ opacity: cureOpacity, marginTop: 6 }}>
            <DividerLabel text="ADA OBATNYA?" color="#E2E8F0" />
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 29,
                fontWeight: 500,
                lineHeight: 1.38,
                color: "#CBD5E1",
              }}
            >
              {curse.cureText}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const WhipPanFlash: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0 || progress >= 1) return null;
  const intensity = Math.sin(progress * Math.PI);
  return (
    <AbsoluteFill
      style={{
        zIndex: 45,
        pointerEvents: "none",
        background: `linear-gradient(90deg, rgba(10,10,16,${intensity * 0.85}), rgba(255,255,255,${intensity * 0.14}), rgba(10,10,16,${intensity * 0.85}))`,
      }}
    />
  );
};
