import React from "react";
import { AbsoluteFill } from "remotion";

interface MuseumBackgroundProps {
  frame: number;
  panX?: number;
  scale?: number;
  dimTop?: boolean;
}

const RainWindow: React.FC<{ x: number; frame: number }> = ({ x, frame }) => {
  const drops = Array.from({ length: 18 }, (_, i) => {
    const startX = (i * 23) % 240;
    const speed = 14 + (i % 5) * 4;
    const y = ((frame * speed + i * 73) % 470) - 30;
    return { x: startX, y, len: 24 + (i % 3) * 10 };
  });

  return (
    <g transform={`translate(${x}, 115)`}>
      <defs>
        <clipPath id={`win-clip-${x}`}>
          <path d="M 0 130 A 120 120 0 0 1 240 130 L 240 460 L 0 460 Z" />
        </clipPath>
      </defs>

      {/* Langit malam di luar jendela */}
      <path
        d="M 0 130 A 120 120 0 0 1 240 130 L 240 460 L 0 460 Z"
        fill="#0D192B"
        stroke="#2B1E17"
        strokeWidth={12}
      />

      {/* Hujan miring animasi */}
      <g clipPath={`url(#win-clip-${x})`}>
        <circle cx="170" cy="110" r="95" fill="rgba(120, 170, 255, 0.08)" />
        {drops.map((d, idx) => (
          <line
            key={idx}
            x1={d.x}
            y1={d.y}
            x2={d.x - 10}
            y2={d.y + d.len}
            stroke="rgba(165, 200, 255, 0.42)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        ))}
        {/* Kisi-kisi jendela */}
        <line x1="80" y1="0" x2="80" y2="460" stroke="#1E1510" strokeWidth={8} />
        <line x1="160" y1="0" x2="160" y2="460" stroke="#1E1510" strokeWidth={8} />
        <line x1="0" y1="160" x2="240" y2="160" stroke="#1E1510" strokeWidth={8} />
        <line x1="0" y1="265" x2="240" y2="265" stroke="#1E1510" strokeWidth={8} />
        <line x1="0" y1="365" x2="240" y2="365" stroke="#1E1510" strokeWidth={8} />
      </g>

      {/* Tirai beludru merah kiri & kanan */}
      <path d="M -38 -15 L 30 -15 L 10 475 L -38 475 Z" fill="#4A1016" />
      <path d="M -20 -15 L 22 -15 L 6 475 L -20 475 Z" fill="#63161E" opacity={0.7} />
      <path d="M 210 -15 L 278 -15 L 278 475 L 230 475 Z" fill="#4A1016" />
      <path d="M 218 -15 L 260 -15 L 260 475 L 234 475 Z" fill="#63161E" opacity={0.7} />
    </g>
  );
};

const DisplayCabinet: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x}, 590)`}>
    <rect x="0" y="0" width="210" height="390" rx="6" fill="#2A1B12" stroke="#452D1E" strokeWidth={6} />
    <rect x="14" y="16" width="182" height="275" fill="#18120E" />
    {/* Lampu lemari hangat */}
    <rect x="14" y="16" width="182" height="275" fill="rgba(255, 200, 120, 0.08)" />
    {/* Rak kaca + spesimen */}
    {[90, 165, 240].map((ry, idx) => (
      <g key={idx}>
        <line x1="16" y1={ry} x2="194" y2={ry} stroke="#5B3D28" strokeWidth={5} />
        <rect x="42" y={ry - 34} width="26" height="30" rx="8" fill="#D6C7B2" opacity={0.65} />
        <circle cx="105" cy={ry - 18} r="15" fill="#C4A47C" opacity={0.55} />
        <rect x="144" y={ry - 42} width="22" height="38" rx="4" fill="#9BB5B0" opacity={0.5} />
      </g>
    ))}
    {/* Dasar lemari */}
    <rect x="14" y="305" width="182" height="72" fill="#22150E" stroke="#3B2518" strokeWidth={3} />
  </g>
);

const GoldPainting: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="0" y="0" width={w} height={h} fill="#A37F3E" rx="4" />
    <rect x="10" y="10" width={w - 20} height={h - 20} fill="#1C1816" />
    <circle cx={w / 2} cy={h * 0.42} r={w * 0.19} fill="#C8B9A6" opacity={0.75} />
    <path
      d={`M ${w * 0.25} ${h - 14} Q ${w / 2} ${h * 0.56} ${w * 0.75} ${h - 14} Z`}
      fill="#2B2420"
    />
    {/* Plakat emas kecil */}
    <rect x={w / 2 - 28} y={h + 10} width="56" height="14" rx="2" fill="#9A793A" />
  </g>
);

const MarbleBust: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x}, 695)`}>
    {/* Pedestal */}
    <rect x="12" y="100" width="96" height="190" fill="#DCD6CC" />
    <rect x="4" y="90" width="112" height="16" fill="#EBE6DD" />
    <rect x="2" y="280" width="116" height="18" fill="#CFC8BC" />
    {/* Patung dada */}
    <circle cx="60" cy="36" r="24" fill="#E8E2D8" />
    <path d="M 32 88 Q 60 56 88 88 Z" fill="#DDD7CD" />
  </g>
);

export const MuseumBackground: React.FC<MuseumBackgroundProps> = ({
  frame,
  panX = 0,
  scale = 1,
  dimTop = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#140E0B", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale}) translateX(${panX}px)`,
          transformOrigin: "center center",
        }}
      >
        <svg width="3200" height="1920" viewBox="0 0 3200 1920">
          {/* Dinding museum */}
          <rect x="0" y="0" width="3200" height="1060" fill="#1F1510" />

          {/* Garis panel dinding vertikal */}
          {Array.from({ length: 28 }, (_, i) => (
            <line
              key={i}
              x1={i * 120}
              y1="0"
              x2={i * 120}
              y2="1040"
              stroke="#2A1D16"
              strokeWidth={3}
            />
          ))}

          {/* Lis kayu tengah dinding */}
          <rect x="0" y="610" width="3200" height="18" fill="#322118" />
          <rect x="0" y="628" width="3200" height="420" fill="#18100C" />

          {/* Jendela hujan berulang */}
          <RainWindow x={480} frame={frame} />
          <RainWindow x={1440} frame={frame} />
          <RainWindow x={2400} frame={frame} />

          {/* Lukisan bingkai emas */}
          <GoldPainting x={130} y={180} w={230} h={290} />
          <GoldPainting x={960} y={200} w={210} h={260} />
          <GoldPainting x={1920} y={180} w={230} h={290} />
          <GoldPainting x={2820} y={200} w={210} h={260} />

          {/* Lemari spesimen & patung */}
          <DisplayCabinet x={210} />
          <MarbleBust x={860} />
          <DisplayCabinet x={1120} />
          <MarbleBust x={1790} />
          <DisplayCabinet x={2080} />
          <MarbleBust x={2740} />

          {/* Lantai kayu gelap */}
          <rect x="0" y="1020" width="3200" height="900" fill="#1A120D" />
          <rect x="0" y="1020" width="3200" height="14" fill="#3A271D" />

          {/* Karpet merah museum + lis emas */}
          <rect x="0" y="1140" width="3200" height="175" fill="#5D1319" />
          <line x1="0" y1="1156" x2="3200" y2="1156" stroke="#C79B4B" strokeWidth={5} />
          <line x1="0" y1="1298" x2="3200" y2="1298" stroke="#C79B4B" strokeWidth={5} />

          {/* Tiang kuningan & tali beludru merah */}
          {[140, 620, 1100, 1580, 2060, 2540, 3020].map((px, idx) => (
            <g key={idx}>
              <rect x={px - 6} y="925" width="12" height="130" fill="#B58E43" />
              <circle cx={px} cy="922" r="12" fill="#D9B462" />
              <ellipse cx={px} cy="1058" rx="22" ry="7" fill="#8C6B2E" />
              <path
                d={`M ${px} 942 Q ${px + 240} 1020 ${px + 480} 942`}
                fill="none"
                stroke="#7D1821"
                strokeWidth={9}
              />
            </g>
          ))}
        </svg>
      </div>

      {dimTop && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,6,5,0.72) 0%, rgba(8,6,5,0.12) 48%, rgba(8,6,5,0.65) 100%)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
