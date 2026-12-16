import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { CurseData } from "../data/curses";
import { FONT_BODY, FONT_DISPLAY } from "./CinematicOverlay";

interface MechanismRoomProps {
  curse: CurseData;
  actFrame?: number;
  frame?: number;
}

export const MechanismRoom: React.FC<MechanismRoomProps> = ({
  curse,
  actFrame,
  frame,
}) => {
  const safeFrame = Number.isFinite(actFrame)
    ? (actFrame as number)
    : Number.isFinite(frame)
      ? (frame as number)
      : 0;

  const pulse = 0.5 + 0.5 * Math.sin(safeFrame * 0.14);
  const progress = interpolate(safeFrame, [0, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 34%, ${curse.accent}24 0%, #0E1018 54%, #06070B 100%)`,
        overflow: "hidden",
      }}
    >
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <pattern
            id={`grid-${curse.id}`}
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={1.5}
            />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="1080"
          height="1350"
          fill={`url(#grid-${curse.id})`}
        />

        {/* Lingkaran bingkai mikroskop / diagram utama */}
        <circle
          cx="540"
          cy="560"
          r="355"
          fill="rgba(10, 12, 18, 0.74)"
          stroke={`${curse.accent}55`}
          strokeWidth={3}
        />
        <circle
          cx="540"
          cy="560"
          r="375"
          fill="none"
          stroke={`${curse.accent}28`}
          strokeWidth={2}
          strokeDasharray="10 14"
        />

        {/* 1. ALERGI AIR: Penampang kulit + tetes air memicu biduran */}
        {curse.id === "water-allergy" && (
          <g>
            {[360, 480, 600, 700].map((dx, i) => {
              const dropY = 260 + ((safeFrame * 11 + i * 75) % 280);
              return (
                <path
                  key={i}
                  d={`M ${dx} ${dropY} C ${dx - 16} ${dropY + 26}, ${dx + 16} ${dropY + 26}, ${dx} ${dropY} Z`}
                  fill="#60A5FA"
                  opacity={0.92}
                />
              );
            })}
            <path
              d="M 225 565 Q 380 545 540 565 Q 700 585 855 565 L 855 645 L 225 645 Z"
              fill="#D9A88F"
            />
            <rect
              x="225"
              y="645"
              width="630"
              height="135"
              fill="#B57564"
              rx="8"
            />
            {[370, 520, 670].map((hx, idx) => (
              <g key={idx}>
                <ellipse
                  cx={hx}
                  cy="562"
                  rx={42 + pulse * 10}
                  ry={16 + pulse * 5}
                  fill="#F43F5E"
                  opacity={0.78}
                />
                <circle
                  cx={hx}
                  cy="625"
                  r={22 + pulse * 20}
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth={3}
                  opacity={1 - pulse * 0.6}
                />
              </g>
            ))}
            <text
              x="540"
              y="845"
              textAnchor="middle"
              fill="#93C5FD"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="700"
              letterSpacing="3"
            >
              KONTAK AIR → REAKSI HISTAMIN KULIT
            </text>
          </g>
        )}

        {/* 2. GIGANTISME: Hipofisis memancarkan hormon pertumbuhan */}
        {curse.id === "gigantism" && (
          <g>
            <path
              d="M 380 560 C 340 420, 440 310, 560 325 C 680 315, 750 420, 710 550 C 700 620, 630 655, 565 650 L 560 725 L 490 725 L 495 645 C 420 645, 390 610, 380 560 Z"
              fill="rgba(245, 185, 113, 0.14)"
              stroke="#F5B971"
              strokeWidth={4}
            />
            <circle
              cx="535"
              cy="545"
              r={32 + pulse * 26}
              fill="rgba(245, 185, 113, 0.22)"
            />
            <circle cx="535" cy="545" r="24" fill="#F59E0B" />
            <circle cx="535" cy="545" r="12" fill="#FEF3C7" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const ang = (i / 8) * Math.PI * 2 + safeFrame * 0.03;
              const dist = 42 + ((safeFrame * 3.5 + i * 24) % 170);
              const px = 535 + Math.cos(ang) * dist;
              const py = 545 + Math.sin(ang) * dist;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r="8"
                  fill="#FDE68A"
                  opacity={1 - dist / 220}
                />
              );
            })}
            <rect
              x="370"
              y="765"
              width="340"
              height="58"
              rx="12"
              fill="rgba(245, 158, 11, 0.18)"
              stroke="#F5B971"
              strokeWidth={2}
            />
            <text
              x="540"
              y="804"
              textAnchor="middle"
              fill="#FDE68A"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="800"
              letterSpacing="3"
            >
              HORMON GH BERLEBIH • 2,72 M
            </text>
          </g>
        )}

        {/* 3. HYPERTRICHOSIS: Heliks DNA berputar + titik mutasi */}
        {curse.id === "hypertrichosis" && (
          <g>
            {Array.from({ length: 15 }, (_, i) => {
              const y = 300 + i * 36;
              const phase = safeFrame * 0.09 + i * 0.45;
              const x1 = 540 + Math.sin(phase) * 145;
              const x2 = 540 - Math.sin(phase) * 145;
              const isMutated = i === 7 || i === 8;
              return (
                <g key={i}>
                  <line
                    x1={x1}
                    y1={y}
                    x2={x2}
                    y2={y}
                    stroke={isMutated ? "#F43F5E" : "#C084FC"}
                    strokeWidth={isMutated ? 6 : 3.5}
                    opacity={0.75}
                  />
                  <circle
                    cx={x1}
                    cy={y}
                    r={isMutated ? 13 : 9}
                    fill={isMutated ? "#FB7185" : "#E9D5FF"}
                  />
                  <circle
                    cx={x2}
                    cy={y}
                    r={isMutated ? 13 : 9}
                    fill={isMutated ? "#FB7185" : "#A855F7"}
                  />
                </g>
              );
            })}
            <circle
              cx="540"
              cy="568"
              r={44 + pulse * 14}
              fill="none"
              stroke="#FB7185"
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            <text
              x="540"
              y="845"
              textAnchor="middle"
              fill="#E9D5FF"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="700"
              letterSpacing="3"
            >
              MUTASI GENETIK FOLIKEL RAMBUT
            </text>
          </g>
        )}

        {/* 4. PICA: Unsur Fe & Zn Defisiensi + Benda Non-Makanan */}
        {curse.id === "pica" && (
          <g>
            <g transform="translate(295, 315)">
              <rect
                x="0"
                y="0"
                width="210"
                height="210"
                rx="18"
                fill="rgba(251, 146, 60, 0.16)"
                stroke="#FB923C"
                strokeWidth={4}
              />
              <text
                x="22"
                y="42"
                fill="#FDBA74"
                fontFamily={FONT_BODY}
                fontSize="26"
                fontWeight="700"
              >
                26
              </text>
              <text
                x="105"
                y="132"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={FONT_DISPLAY}
                fontSize="92"
              >
                Fe
              </text>
              <text
                x="105"
                y="182"
                textAnchor="middle"
                fill="#FDBA74"
                fontFamily={FONT_BODY}
                fontSize="24"
                fontWeight="700"
              >
                ZAT BESI
              </text>
            </g>
            <g transform="translate(575, 315)">
              <rect
                x="0"
                y="0"
                width="210"
                height="210"
                rx="18"
                fill="rgba(251, 146, 60, 0.12)"
                stroke="#FDBA74"
                strokeWidth={3}
              />
              <text
                x="22"
                y="42"
                fill="#FDBA74"
                fontFamily={FONT_BODY}
                fontSize="26"
                fontWeight="700"
              >
                30
              </text>
              <text
                x="105"
                y="132"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={FONT_DISPLAY}
                fontSize="92"
              >
                Zn
              </text>
              <text
                x="105"
                y="182"
                textAnchor="middle"
                fill="#FDBA74"
                fontFamily={FONT_BODY}
                fontSize="24"
                fontWeight="700"
              >
                ZINK
              </text>
            </g>
            <rect
              x="300"
              y="595"
              width="480"
              height="32"
              rx="16"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={2}
            />
            <rect
              x="304"
              y="599"
              width={interpolate(progress, [0, 1], [340, 95], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              height="24"
              rx="12"
              fill="#EF4444"
            />
            <text
              x="540"
              y="690"
              textAnchor="middle"
              fill="#FDBA74"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="800"
              letterSpacing="3"
            >
              DEFISIENSI NUTRISI & DORONGAN OTAK
            </text>
            <ellipse
              cx="540"
              cy="780"
              rx="130"
              ry="26"
              fill="none"
              stroke="#94A3B8"
              strokeWidth={4}
            />
            <line
              x1="485"
              y1="775"
              x2="555"
              y2="762"
              stroke="#CBD5E1"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <circle cx="585" cy="772" r="14" fill="#64748B" />
          </g>
        )}

        {/* 5. TANPA NYERI (CIP): Sinyal saraf api -> terputus di gen SCN9A */}
        {curse.id === "cip" && (
          <g>
            <g transform="translate(295, 560)">
              <path
                d="M 0 40 Q -48 -15 0 -75 Q 48 -15 0 40 Z"
                fill="#F97316"
                transform={`scale(${0.92 + pulse * 0.14})`}
              />
              <path d="M 0 32 Q -24 -8 0 -42 Q 24 -8 0 32 Z" fill="#FDE047" />
            </g>
            <line
              x1="340"
              y1="560"
              x2="520"
              y2="560"
              stroke="#F87171"
              strokeWidth={8}
            />
            <line
              x1="575"
              y1="560"
              x2="735"
              y2="560"
              stroke="#334155"
              strokeWidth={8}
              strokeDasharray="12 10"
            />
            <circle
              cx={345 + ((safeFrame * 8) % 165)}
              cy="560"
              r="14"
              fill="#FEF08A"
            />
            <g transform="translate(545, 560)">
              <circle
                cx="0"
                cy="0"
                r={44 + pulse * 8}
                fill="rgba(239, 68, 68, 0.25)"
                stroke="#EF4444"
                strokeWidth={4}
              />
              <line
                x1="-22"
                y1="-22"
                x2="22"
                y2="22"
                stroke="#FFFFFF"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line
                x1="22"
                y1="-22"
                x2="-22"
                y2="22"
                stroke="#FFFFFF"
                strokeWidth={8}
                strokeLinecap="round"
              />
            </g>
            <circle
              cx="785"
              cy="560"
              r="62"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={4}
            />
            <text
              x="785"
              y="570"
              textAnchor="middle"
              fill="#94A3B8"
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
            >
              OTAK
            </text>
            <text
              x="540"
              y="770"
              textAnchor="middle"
              fill="#FCA5A5"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="800"
              letterSpacing="3"
            >
              SINYAL NYERI TERPUTUS (MUTASI SCN9A)
            </text>
          </g>
        )}

        {/* 6. SCID: Ruang gelembung steril dikelilingi patogen */}
        {curse.id === "scid" && (
          <g>
            <circle
              cx="540"
              cy="540"
              r="190"
              fill="rgba(56, 189, 248, 0.14)"
              stroke="#38BDF8"
              strokeWidth={5}
            />
            <circle
              cx="540"
              cy="540"
              r="145"
              fill="none"
              stroke="rgba(125, 211, 252, 0.3)"
              strokeWidth={2}
              strokeDasharray="8 8"
            />
            <path
              d="M 540 445 L 615 478 L 605 572 C 598 612, 570 638, 540 652 C 510 638, 482 612, 475 572 L 465 478 Z"
              fill="rgba(239, 68, 68, 0.18)"
              stroke="#F87171"
              strokeWidth={4}
            />
            <text
              x="540"
              y="555"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_DISPLAY}
              fontSize="56"
            >
              0%
            </text>
            <text
              x="540"
              y="592"
              textAnchor="middle"
              fill="#BAE6FD"
              fontFamily={FONT_BODY}
              fontSize="20"
              fontWeight="700"
            >
              SEL T & B
            </text>
            {Array.from({ length: 8 }, (_, i) => {
              const ang = (i / 8) * Math.PI * 2 + safeFrame * 0.035;
              const r = 248 + Math.sin(safeFrame * 0.1 + i) * 16;
              const gx = 540 + Math.cos(ang) * r;
              const gy = 540 + Math.sin(ang) * r;
              return (
                <g key={i} transform={`translate(${gx}, ${gy})`}>
                  <circle cx="0" cy="0" r="17" fill="#4ADE80" opacity={0.88} />
                  <circle
                    cx="0"
                    cy="0"
                    r="24"
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                  />
                </g>
              );
            })}
            <text
              x="540"
              y="845"
              textAnchor="middle"
              fill="#7DD3FC"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="800"
              letterSpacing="3"
            >
              TANPA PERTAHANAN IMUN ALAMI
            </text>
          </g>
        )}

        {/* 7. TREE MAN: Partikel HPV memicu pertumbuhan keratin kulit kayu */}
        {curse.id === "tree-man" && (
          <g>
            <rect
              x="240"
              y="650"
              width="600"
              height="90"
              rx="10"
              fill="#A67B5B"
            />
            {[330, 440, 540, 650, 745].map((bx, i) => {
              const growH = (115 + (i % 3) * 55) * (0.45 + progress * 0.55);
              return (
                <polygon
                  key={i}
                  points={`${bx - 36},655 ${bx - 12},${655 - growH} ${bx + 18},${655 - growH * 0.85} ${bx + 36},655`}
                  fill="#6B4C2E"
                  stroke="#3E2B18"
                  strokeWidth={3}
                />
              );
            })}
            {[360, 490, 610, 710].map((vx, i) => {
              const vy = 350 + Math.sin(safeFrame * 0.1 + i * 1.4) * 26;
              return (
                <g key={i} transform={`translate(${vx}, ${vy})`}>
                  <polygon
                    points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14"
                    fill="rgba(74, 222, 128, 0.24)"
                    stroke="#4ADE80"
                    strokeWidth={3.5}
                  />
                  <text
                    x="0"
                    y="7"
                    textAnchor="middle"
                    fill="#BBF7D0"
                    fontFamily={FONT_BODY}
                    fontSize="18"
                    fontWeight="800"
                  >
                    HPV
                  </text>
                </g>
              );
            })}
            <text
              x="540"
              y="825"
              textAnchor="middle"
              fill="#86EFAC"
              fontFamily={FONT_BODY}
              fontSize="26"
              fontWeight="800"
              letterSpacing="3"
            >
              INFEKSI HPV TAK TERKENDALI DI EPIDERMIS
            </text>
          </g>
        )}

        {/* 8. PORPHYRIA: Gangguan cincin Heme + sensitivitas sinar UV */}
        {curse.id === "porphyria" && (
          <g>
            <polygon
              points="790,260 865,335 595,550 545,495"
              fill="rgba(253, 224, 71, 0.2)"
            />
            <circle
              cx="805"
              cy="310"
              r={36 + pulse * 8}
              fill="#FACC15"
              opacity={0.9}
            />
            <circle
              cx="510"
              cy="560"
              r="145"
              fill="none"
              stroke="#FB7185"
              strokeWidth={5}
              strokeDasharray="16 10"
            />
            {[0, 90, 180, 270].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180 + safeFrame * 0.015;
              const rx = 510 + Math.cos(rad) * 145;
              const ry = 560 + Math.sin(rad) * 145;
              return (
                <circle
                  key={idx}
                  cx={rx}
                  cy={ry}
                  r="24"
                  fill="#881337"
                  stroke="#FDA4AF"
                  strokeWidth={3}
                />
              );
            })}
            <circle cx="510" cy="560" r="46" fill="#BE123C" />
            <text
              x="510"
              y="572"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_DISPLAY}
              fontSize="38"
            >
              HEME
            </text>
            <rect
              x="355"
              y="755"
              width="370"
              height="56"
              rx="12"
              fill="rgba(251, 113, 133, 0.2)"
              stroke="#FB7185"
              strokeWidth={2.5}
            />
            <text
              x="540"
              y="792"
              textAnchor="middle"
              fill="#FECDD3"
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
              letterSpacing="2.5"
            >
              ENZIM PEMBENTUK DARAH TERHAMBAT
            </text>
          </g>
        )}

        {/* 9. KURU: Protein prion salah lipat menyebar di otak */}
        {curse.id === "kuru" && (
          <g>
            <path
              d="M 340 560 C 310 410, 420 305, 550 320 C 690 310, 775 415, 740 555 C 725 630, 645 668, 560 662 C 470 675, 365 640, 340 560 Z"
              fill="rgba(226, 240, 121, 0.1)"
              stroke="#E2F079"
              strokeWidth={4}
            />
            {[
              { x: 470, y: 450, d: 0 },
              { x: 560, y: 420, d: 12 },
              { x: 635, y: 485, d: 24 },
              { x: 515, y: 550, d: 34 },
              { x: 605, y: 575, d: 44 },
              { x: 425, y: 545, d: 52 },
            ].map((node, i) => {
              const active = safeFrame > node.d;
              const s = active ? 1 + pulse * 0.14 : 0.6;
              return (
                <g
                  key={i}
                  transform={`translate(${node.x}, ${node.y}) scale(${s})`}
                  opacity={active ? 1 : 0.25}
                >
                  <polygon
                    points="0,-24 22,16 -22,16"
                    fill={active ? "#E2F079" : "#475569"}
                    stroke="#18181B"
                    strokeWidth={2}
                  />
                </g>
              );
            })}
            <rect
              x="350"
              y="750"
              width="380"
              height="58"
              rx="12"
              fill="rgba(226, 240, 121, 0.15)"
              stroke="#E2F079"
              strokeWidth={2.5}
            />
            <text
              x="540"
              y="788"
              textAnchor="middle"
              fill="#F7FEE7"
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="800"
              letterSpacing="2.5"
            >
              PROTEIN PRION • KASUS TERAKHIR 2009
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
