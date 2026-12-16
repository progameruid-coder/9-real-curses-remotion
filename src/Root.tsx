
import React from "react";
import {
  Composition,
  AbsoluteFill
} from "remotion";

const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B12",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          fontSize: 65,
          fontWeight: 900,
          textAlign: "center",
          padding: 40,
        }}
      >
        9 KONDISI MEDIS
        <br />
        PALING LANGKA
      </div>

      <div
        style={{
          fontSize: 28,
          color: "#F5A623",
          marginTop: 20,
          letterSpacing: 5,
        }}
      >
        SEJARAH MEDIS YANG NYATA
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={MainVideo}
        durationInFrames={2700}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
