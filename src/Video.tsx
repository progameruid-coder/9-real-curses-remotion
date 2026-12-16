
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

const scenes = [
  {
    title: "9 KONDISI MEDIS",
    subtitle: "YANG SULIT DIPERCAYA",
    description: "Inilah sembilan kondisi medis nyata yang sangat langka.",
    visual: "🧬",
    color: "#8B5CF6",
  },
  {
    title: "ALERGI AIR",
    subtitle: "AQUAGENIC URTICARIA",
    description:
      "Air yang seharusnya menyegarkan justru dapat memicu biduran dan rasa gatal pada kulit.",
    visual: "💧",
    color: "#38BDF8",
  },
  {
    title: "GIGANTISME",
    subtitle: "PERTUMBUHAN TUBUH BERLEBIHAN",
    description:
      "Kelebihan hormon pertumbuhan dapat menyebabkan tubuh tumbuh jauh lebih tinggi dari biasanya.",
    visual: "🧍",
    color: "#F59E0B",
  },
  {
    title: "HYPERTRICHOSIS",
    subtitle: "SINDROM MANUSIA SERIGALA",
    description:
      "Kondisi langka yang menyebabkan pertumbuhan rambut berlebihan pada bagian tubuh tertentu.",
    visual: "🐺",
    color: "#A78BFA",
  },
  {
    title: "PICA",
    subtitle: "KEINGINAN MEMAKAN BENDA NONMAKANAN",
    description:
      "Penderitanya memiliki dorongan untuk memakan benda yang bukan makanan, seperti tanah atau kertas.",
    visual: "🧠",
    color: "#F97316",
  },
  {
    title: "TIDAK MERASAKAN SAKIT",
    subtitle: "CONGENITAL INSENSITIVITY TO PAIN",
    description:
      "Kelainan bawaan yang membuat seseorang tidak dapat merasakan rasa sakit seperti orang pada umumnya.",
    visual: "⚡",
    color: "#EF4444",
  },
  {
    title: "SCID",
    subtitle: "BUBBLE BOY DISEASE",
    description:
      "Gangguan kekebalan tubuh berat yang membuat tubuh sangat rentan terhadap infeksi.",
    visual: "🫧",
    color: "#38BDF8",
  },
  {
    title: "TREE MAN SYNDROME",
    subtitle: "EPIDERMODYSPLASIA VERRUCIFORMIS",
    description:
      "Kelainan kulit langka yang dapat menyebabkan pertumbuhan kutil tebal menyerupai kulit pohon.",
    visual: "🌳",
    color: "#22C55E",
  },
  {
    title: "PORPHYRIA",
    subtitle: "VAMPIRE DISEASE",
    description:
      "Kelompok kelainan langka yang memengaruhi produksi heme dalam tubuh.",
    visual: "🩸",
    color: "#DC2626",
  },
  {
    title: "KURU",
    subtitle: "PENYAKIT NEUROLOGIS LANGKA",
    description:
      "Penyakit prion langka yang menyerang otak dan sistem saraf.",
    visual: "🧠",
    color: "#C084FC",
  },
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneDuration = 270;
  const sceneIndex = Math.min(
    Math.floor(frame / sceneDuration),
    scenes.length - 1
  );

  const localFrame = frame % sceneDuration;
  const scene = scenes[sceneIndex];

  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 15,
      stiffness: 80,
    },
  });

  const opacity = interpolate(
    localFrame,
    [0, 20, 235, 269],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const zoom = interpolate(
    localFrame,
    [0, 269],
    [0.85, 1.12]
  );

  const float = Math.sin(localFrame / 18) * 12;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #080B16, #151329, #070910)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 40%, ${scene.color}30, transparent 65%)`,
          opacity: 0.9,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          border: `2px solid ${scene.color}35`,
          borderRadius: "50%",
          transform: `scale(${zoom})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          border: `1px solid ${scene.color}50`,
          borderRadius: "50%",
          transform: `scale(${zoom})`,
        }}
      />

      <div
        style={{
          width: "90%",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          textAlign: "center",
          opacity,
          transform: `translateY(${(1 - entrance) * 100}px)`,
        }}
      >
        <div
          style={{
            fontSize: 25,
            letterSpacing: 8,
            color: scene.color,
            fontWeight: 800,
            marginBottom: 35,
          }}
        >
          {sceneIndex === 0
            ? "DOKUMENTER MEDIS"
            : `KONDISI LANGKA 0${sceneIndex}`}
        </div>

        <div
          style={{
            fontSize: 190,
            marginBottom: 35,
            transform: `translateY(${float}px) scale(${zoom})`,
            filter: `drop-shadow(0 0 35px ${scene.color}90)`,
          }}
        >
          {scene.visual}
        </div>

        <div
          style={{
            fontSize: scene.title.length > 20 ? 58 : 76,
            fontWeight: 900,
            lineHeight: 1.15,
            marginBottom: 25,
            textShadow: "0 5px 25px #000",
          }}
        >
          {scene.title}
        </div>

        <div
          style={{
            color: scene.color,
            fontSize: 27,
            fontWeight: 800,
            letterSpacing: 2,
            marginBottom: 35,
          }}
        >
          {scene.subtitle}
        </div>

        <div
          style={{
            fontSize: 31,
            lineHeight: 1.5,
            color: "#E5E7EB",
            maxWidth: 900,
            padding: "0 20px",
          }}
        >
          {scene.description}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 85,
          width: "75%",
          height: 5,
          background: "#FFFFFF25",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(localFrame / sceneDuration) * 100}%`,
            height: "100%",
            background: scene.color,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 35,
          fontSize: 21,
          color: "#9CA3AF",
          letterSpacing: 4,
        }}
      >
        MEDICAL DOCUMENTARY
      </div>
    </AbsoluteFill>
  );
};
