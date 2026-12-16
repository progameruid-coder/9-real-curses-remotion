import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { CurseData } from "../data/curses";
import { FONT_BODY, FONT_DISPLAY } from "./CinematicOverlay";

interface MechanismRoomProps {
  curse: CurseData;
  frame: number;
}

export const MechanismRoom: React.FC<MechanismRoomProps> = ({
  curse,
  frame,
}) => {
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0C12", overflow: "hidden" }}>
      {/* Latar ruangan laboratorium gelap + kisi halus */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 34%, ${curse.accent}24 0%, #0D1018 52%, #05060A 100%)`,
        }}
      />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Grid arsip medis tipis */}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 96}
            y1="0"
            x2={i * 96}
            y2="1150"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth={1.5}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 96}
            x2="1080"
            y2={i * 96}
            stroke="rgba(255,255,255,0.035)"
            strokeWidth={1.5}
          />
        ))}

        {/* Bingkai papan presentasi medis */}
        <rect
          x="76"
          y="150"
          width="928"
          height="780"
          rx="28"
          fill="rgba(12, 16, 26, 0.78)"
          stroke={`${curse.accent}55`}
          strokeWidth={3}
        />

        {/* Label sudut kiri atas bingkai */}
        <rect
          x="110"
          y="184"
          width="330"
          height="42"
          rx="21"
          fill={`${curse.accent}22`}
          stroke={`${curse.accent}77`}
          strokeWidth={1.5}
        />
        <text
          x="275"
          y="212"
          textAnchor="middle"
          fill={curse.accent}
          fontFamily={FONT_BODY}
          fontSize="20"
          fontWeight="800"
          letterSpacing="3"
        >
          MEKANISME MEDIS 0{curse.index}
        </text>

        {/* === 1. AQUAGENIC URTICARIA (Penampang kulit + tetesan air -> biduran) === */}
        {curse.id === "water-allergy" && (
          <g transform="translate(140, 270)">
            {/* Lapisan dermis */}
            <rect x="0" y="390" width="800" height="190" rx="18" fill="#5A232B" />
            {/* Lapisan epidermis */}
            <path
              d={`M 0 390 L 180 390 Q 260 ${390 - pulse * 52} 340 390 L 450 390 Q 540 ${
                390 - pulse * 64
              } 630 390 L 800 390 L 800 445 L 0 445 Z`}
              fill="#D99B82"
              stroke="#F87171"
              strokeWidth={4}
            />
            {/* Glow peradangan */}
            <ellipse cx="260" cy="395" rx="75" ry="26" fill="#EF4444" opacity={0.45 + pulse * 0.35} />
            <ellipse cx="540" cy="395" rx="85" ry="30" fill="#EF4444" opacity={0.45 + pulse * 0.35} />

            {/* Tetesan air jatuh ke kulit */}
            {[220, 290, 500, 575].map((xPos, i) => {
              const dropY = ((frame * 8 + i * 75) % 310) + 40;
              return (
                <path
                  key={i}
                  d={`M ${xPos} ${dropY} C ${xPos - 14} ${dropY + 24} ${xPos - 14} ${
                    dropY + 40
                  } ${xPos} ${dropY + 40} C ${xPos + 14} ${dropY + 40} ${xPos + 14} ${
                    dropY + 24
                  } ${xPos} ${dropY} Z`}
                  fill="#60A5FA"
                  opacity={0.92}
                />
              );
            })}

            {/* Sel mast melepaskan histamin */}
            {[260, 540].map((cx, idx) => (
              <g key={idx}>
                <circle cx={cx} cy="505" r="32" fill="#991B1B" stroke="#FCA5A5" strokeWidth={3} />
                {[0, 1, 2, 3, 4].map((p) => {
                  const progress = ((frame * 2.5 + p * 22) % 90) / 90;
                  const px = cx + Math.cos(p * 1.2) * (progress * 70);
                  const py = 490 - progress * 85;
                  return (
                    <circle
                      key={p}
                      cx={px}
                      cy={py}
                      r={5}
                      fill="#FDE047"
                      opacity={1 - progress}
                    />
                  );
                })}
              </g>
            ))}

            <text x="400" y="555" textAnchor="middle" fill="#FCA5A5" fontFamily={FONT_BODY} fontSize="24" fontWeight="700">
              REAKSI HISTAMIN & BIDURAN SAAT KONTAK AIR
            </text>
          </g>
        )}

        {/* === 2. GIGANTISME (Kelenjar hipofisis memancarkan Hormon Pertumbuhan) === */}
        {curse.id === "gigantism" && (
          <g transform="translate(140, 260)">
            {/* Siluet kepala & otak */}
            <path
              d="M 170 480 L 170 400 C 100 370 90 250 130 165 C 165 90 285 70 365 115 C 435 155 450 255 420 330 L 440 370 L 405 385 L 400 445 L 325 460 L 325 510"
              fill="#1E2433"
              stroke="#94A3B8"
              strokeWidth={4}
            />
            {/* Kelenjar hipofisis bersinar */}
            <circle cx="285" cy="275" r={30 + pulse * 14} fill="#F5B971" opacity={0.28} />
            <circle cx="285" cy="275" r="18" fill="#F59E0B" stroke="#FEF3C7" strokeWidth={3} />

            {/* Partikel GH mengalir ke grafik tinggi badan */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = ((frame * 3 + i * 26) % 150) / 150;
              const x = 305 + t * 260;
              const y = 275 + Math.sin(t * Math.PI * 2 + i) * 28;
              return (
                <g key={i} transform={`translate(${x}, ${y})`} opacity={1 - t * 0.35}>
                  <circle r="11" fill="#FBBF24" />
                  <text y="4" textAnchor="middle" fill="#1F1206" fontFamily={FONT_BODY} fontSize="11" fontWeight="900">
                    GH
                  </text>
                </g>
              );
            })}

            {/* Grafik pertumbuhan tulang/tinggi terus naik */}
            {[0, 1, 2, 3].map((b) => {
              const baseH = 120 + b * 75;
              const grow = interpolate(frame, [0, 70], [0.4, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const h = baseH * grow;
              return (
                <rect
                  key={b}
                  x={565 + b * 55}
                  y={520 - h}
                  width="36"
                  height={h}
                  rx="8"
                  fill={b === 3 ? "#F5B971" : "#64748B"}
                />
              );
            })}

            <text x="285" y="340" textAnchor="middle" fill="#FDE68A" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              TUMOR HIPOFISIS
            </text>
            <text x="665" y="562" textAnchor="middle" fill="#F5B971" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              2,72 METER
            </text>
          </g>
        )}

        {/* === 3. HYPERTRICHOSIS (Mutasi DNA + Folikel rambut hiperaktif) === */}
        {curse.id === "hypertrichosis" && (
          <g transform="translate(150, 270)">
            {/* Heliks DNA animasi */}
            {Array.from({ length: 14 }, (_, i) => {
              const y = 40 + i * 36;
              const phase = frame / 10 + i * 0.55;
              const x1 = 190 + Math.sin(phase) * 85;
              const x2 = 190 - Math.sin(phase) * 85;
              const isMutated = i === 6 || i === 7;
              return (
                <g key={i}>
                  <line
                    x1={x1}
                    y1={y}
                    x2={x2}
                    y2={y}
                    stroke={isMutated ? "#E879F9" : "#64748B"}
                    strokeWidth={isMutated ? 6 : 3}
                  />
                  <circle cx={x1} cy={y} r={isMutated ? 11 : 7} fill={isMutated ? "#C084FC" : "#94A3B8"} />
                  <circle cx={x2} cy={y} r={isMutated ? 11 : 7} fill={isMutated ? "#F0ABFC" : "#CBD5E1"} />
                </g>
              );
            })}

            {/* Lingkaran sorotan mutasi */}
            <circle
              cx="190"
              cy="275"
              r={58 + pulse * 10}
              fill="none"
              stroke="#C084FC"
              strokeWidth={3}
              strokeDasharray="10 8"
            />

            {/* Folikel rambut tumbuh cepat di kanan */}
            <rect x="430" y="370" width="330" height="165" rx="16" fill="#3B2336" stroke="#C084FC" strokeWidth={2.5} />
            {[485, 555, 625, 695].map((fx, idx) => {
              const hairGrow = interpolate(frame, [5 + idx * 5, 65], [20, 240], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g key={idx}>
                  <ellipse cx={fx} cy="455" rx="16" ry="24" fill="#A855F7" opacity={0.6} />
                  <path
                    d={`M ${fx} 450 Q ${fx + (idx % 2 === 0 ? -18 : 18)} ${450 - hairGrow / 2} ${
                      fx + (idx % 2 === 0 ? 12 : -12)
                    } ${450 - hairGrow}`}
                    fill="none"
                    stroke="#E9D5FF"
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            <text x="190" y="565" textAnchor="middle" fill="#D8B4FE" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              MUTASI GENETIK
            </text>
            <text x="595" y="565" textAnchor="middle" fill="#E9D5FF" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              FOLIKEL HIPERAKTIF
            </text>
          </g>
        )}

        {/* === 4. PICA (Piring benda non-makanan + Defisiensi Zat Besi Fe) === */}
        {curse.id === "pica" && (
          <g transform="translate(140, 270)">
            {/* Piring keramik */}
            <circle cx="265" cy="300" r="190" fill="#1E293B" stroke="#94A3B8" strokeWidth={8} />
            <circle cx="265" cy="300" r="138" fill="#0F172A" stroke="#475569" strokeWidth={3} />

            {/* Paku besi, batu/tanah, & kapur di atas piring */}
            <g transform={`translate(265, 300) rotate(${Math.sin(frame / 16) * 5})`}>
              {/* Paku */}
              <rect x="-85" y="-34" width="135" height="14" rx="4" fill="#CBD5E1" />
              <rect x="-92" y="-45" width="14" height="36" rx="3" fill="#94A3B8" />
              {/* Gumpalan tanah/batu */}
              <path d="M -55 30 Q -25 5 12 24 Q 32 52 -10 68 Q -65 62 -55 30 Z" fill="#92400E" />
              {/* Batang kapur */}
              <rect x="28" y="-12" width="66" height="22" rx="6" fill="#F1F5F9" transform="rotate(28)" />
            </g>

            {/* Kartu unsur Zat Besi (Fe) berkedip rendah */}
            <g transform="translate(530, 140)">
              <rect
                x="0"
                y="0"
                width="225"
                height="265"
                rx="22"
                fill="#29170D"
                stroke="#FB923C"
                strokeWidth={4 + pulse * 3}
              />
              <text x="26" y="48" fill="#FDBA74" fontFamily={FONT_BODY} fontSize="30" fontWeight="800">
                26
              </text>
              <text x="112" y="165" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="118">
                Fe
              </text>
              <text x="112" y="218" textAnchor="middle" fill="#FB923C" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
                ZAT BESI RENDAH
              </text>
              {/* Panah turun animasi */}
              <path
                d={`M 112 ${295 + pulse * 14} L 112 ${365 + pulse * 14} M 88 ${342 + pulse * 14} L 112 ${
                  368 + pulse * 14
                } L 136 ${342 + pulse * 14}`}
                fill="none"
                stroke="#EF4444"
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <text x="265" y="555" textAnchor="middle" fill="#FED7AA" fontFamily={FONT_BODY} fontSize="23" fontWeight="800">
              DORONGAN BENDA NON-MAKANAN
            </text>
          </g>
        )}

        {/* === 5. CIP (Sinyal nyeri dari jari terputus di gen SCN9A sebelum otak) === */}
        {curse.id === "cip" && (
          <g transform="translate(130, 270)">
            {/* Sumber bahaya/api di kiri */}
            <circle cx="105" cy="310" r="68" fill="#451A1A" stroke="#EF4444" strokeWidth={4} />
            <path d="M 105 348 C 72 325 84 282 105 258 C 126 282 138 325 105 348 Z" fill="#F97316" />
            <path d="M 105 340 C 88 324 94 298 105 282 C 116 298 122 324 105 340 Z" fill="#FDE047" />

            {/* Jalur saraf kiri (aktif) */}
            <line x1="173" y1="310" x2="390" y2="310" stroke="#F87171" strokeWidth={10} strokeLinecap="round" />

            {/* Impuls listrik bergerak hingga titik putus */}
            {[0, 1, 2].map((i) => {
              const t = ((frame * 4 + i * 35) % 100) / 100;
              const px = 180 + t * 195;
              return (
                <circle key={i} cx={px} cy="310" r="12" fill="#FEF08A" opacity={1 - t * 0.4} />
              );
            })}

            {/* Blokade mutasi gen SCN9A di tengah */}
            <rect
              x="395"
              y="225"
              width="125"
              height="170"
              rx="18"
              fill="#2B1115"
              stroke="#EF4444"
              strokeWidth={4}
            />
            <line x1="425" y1="262" x2="490" y2="328" stroke="#EF4444" strokeWidth={9} strokeLinecap="round" />
            <line x1="490" y1="262" x2="425" y2="328" stroke="#EF4444" strokeWidth={9} strokeLinecap="round" />
            <text x="458" y="372" textAnchor="middle" fill="#FCA5A5" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              SCN9A
            </text>

            {/* Jalur saraf kanan (padam / putus) */}
            <line
              x1="525"
              y1="310"
              x2="655"
              y2="310"
              stroke="#475569"
              strokeWidth={8}
              strokeDasharray="16 14"
            />

            {/* Otak di kanan (tidak menerima alarm) */}
            <circle cx="725" cy="310" r="78" fill="#1E293B" stroke="#64748B" strokeWidth={4} />
            <text x="725" y="304" textAnchor="middle" fill="#94A3B8" fontFamily={FONT_BODY} fontSize="26" fontWeight="800">
              OTAK
            </text>
            <text x="725" y="336" textAnchor="middle" fill="#64748B" fontFamily={FONT_BODY} fontSize="20" fontWeight="700">
              0 SINYAL
            </text>

            <text x="415" y="510" textAnchor="middle" fill="#FCA5A5" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              SINYAL NYERI TERPUTUS SEBELUM MENCAPAI OTAK
            </text>
          </g>
        )}

        {/* === 6. SCID (Kubah steril + kuman luar + slot Sel T / Sel B kosong) === */}
        {curse.id === "scid" && (
          <g transform="translate(140, 260)">
            {/* Kubah isolasi di tengah */}
            <circle
              cx="400"
              cy="285"
              r="185"
              fill="rgba(56, 189, 248, 0.1)"
              stroke="#38BDF8"
              strokeWidth={5}
            />

            {/* Slot Sel Imun T & B berkedip kosong */}
            <g opacity={0.45 + pulse * 0.45}>
              <circle cx="330" cy="285" r="46" fill="none" stroke="#94A3B8" strokeWidth={4} strokeDasharray="10 8" />
              <text x="330" y="294" textAnchor="middle" fill="#BAE6FD" fontFamily={FONT_BODY} fontSize="26" fontWeight="800">
                SEL T
              </text>
              <text x="330" y="358" textAnchor="middle" fill="#F87171" fontFamily={FONT_BODY} fontSize="19" fontWeight="800">
                ABSEN
              </text>

              <circle cx="470" cy="285" r="46" fill="none" stroke="#94A3B8" strokeWidth={4} strokeDasharray="10 8" />
              <text x="470" y="294" textAnchor="middle" fill="#BAE6FD" fontFamily={FONT_BODY} fontSize="26" fontWeight="800">
                SEL B
              </text>
              <text x="470" y="358" textAnchor="middle" fill="#F87171" fontFamily={FONT_BODY} fontSize="19" fontWeight="800">
                ABSEN
              </text>
            </g>

            {/* Patogen mengorbit di luar perisai */}
            {Array.from({ length: 8 }, (_, i) => {
              const angle = frame / 26 + (i * Math.PI * 2) / 8;
              const radius = 232 + Math.sin(frame / 7 + i) * 12;
              const px = 400 + Math.cos(angle) * radius;
              const py = 285 + Math.sin(angle) * radius * 0.82;
              return (
                <g key={i} transform={`translate(${px}, ${py})`}>
                  <circle r="18" fill="#22C55E" opacity={0.88} />
                  <circle r="8" fill="#BBF7D0" />
                </g>
              );
            })}

            <text x="400" y="555" textAnchor="middle" fill="#7DD3FC" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              PERTAHANAN IMUN NYARIS NOL • BUTUH ISOLASI STERIL
            </text>
          </g>
        )}

        {/* === 7. TREE MAN (Virus HPV masuk kulit -> pertumbuhan keratin seperti kulit kayu) === */}
        {curse.id === "tree-man" && (
          <g transform="translate(140, 270)">
            {/* Lapisan kulit bawah */}
            <rect x="40" y="395" width="720" height="150" rx="18" fill="#2A3B2F" stroke="#4ADE80" strokeWidth={2.5} />

            {/* Pertumbuhan keratin tebal seperti kulit pohon */}
            {[160, 260, 365, 470, 580].map((bx, i) => {
              const maxH = [150, 235, 280, 220, 165][i];
              const h = interpolate(frame, [i * 4, 65], [30, maxH], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g key={i}>
                  <path
                    d={`M ${bx - 36} 402 L ${bx - 22} ${402 - h} L ${bx} ${402 - h - 22} L ${bx + 24} ${
                      402 - h + 8
                    } L ${bx + 36} 402 Z`}
                    fill="#6B4A2E"
                    stroke="#3F2917"
                    strokeWidth={4}
                  />
                  {/* Garis tekstur kayu */}
                  <line x1={bx - 8} y1={390} x2={bx - 4} y2={415 - h} stroke="#8C6440" strokeWidth={3} />
                </g>
              );
            })}

            {/* Partikel virus HPV bersinar di lapisan basal */}
            {[200, 360, 520].map((vx, i) => (
              <g key={i} transform={`translate(${vx}, ${465 + Math.sin(frame / 7 + i) * 8})`}>
                <polygon
                  points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12"
                  fill="#22C55E"
                  stroke="#DCFCE7"
                  strokeWidth={2.5}
                />
                <text y="6" textAnchor="middle" fill="#052E16" fontFamily={FONT_BODY} fontSize="14" fontWeight="900">
                  HPV
                </text>
              </g>
            ))}

            <text x="400" y="582" textAnchor="middle" fill="#86EFAC" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              INFEKSI HPV TAK TERKENDALI MEMICU LESI KERATIN EKSTREM
            </text>
          </g>
        )}

        {/* === 8. PORPHYRIA (Blokade jalur Heme + paparan sinar matahari) === */}
        {curse.id === "porphyria" && (
          <g transform="translate(135, 270)">
            {/* Sinar matahari di atas kanan */}
            <circle cx="670" cy="115" r={46 + pulse * 8} fill="#FACC15" opacity={0.9} />
            {[0, 1, 2, 3].map((r) => (
              <line
                key={r}
                x1={610 - r * 28}
                y1={155 + r * 8}
                x2={450 - r * 42}
                y2={310}
                stroke="#FDE047"
                strokeWidth={5}
                opacity={0.45 + pulse * 0.35}
                strokeDasharray="16 10"
              />
            ))}

            {/* Jalur sintesis Heme yang terblokir */}
            <rect x="40" y="330" width="180" height="90" rx="16" fill="#2A1620" stroke="#FB7185" strokeWidth={3} />
            <text x="130" y="384" textAnchor="middle" fill="#FFE4E6" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              PREKURSOR
            </text>

            <line x1="220" y1="375" x2="310" y2="375" stroke="#FB7185" strokeWidth={6} />

            {/* Titik Blokade Enzim */}
            <rect x="315" y="315" width="185" height="120" rx="18" fill="#4C0519" stroke="#F43F5E" strokeWidth={4} />
            <text x="407" y="366" textAnchor="middle" fill="#FDA4AF" fontFamily={FONT_BODY} fontSize="22" fontWeight="800">
              CACAT ENZIM
            </text>
            <text x="407" y="402" textAnchor="middle" fill="#FDE047" fontFamily={FONT_BODY} fontSize="20" fontWeight="800">
              PORFIRIN MENUMPUK
            </text>

            {/* Jalur ke Heme putus */}
            <line x1="505" y1="375" x2="585" y2="375" stroke="#64748B" strokeWidth={5} strokeDasharray="10 10" />
            <rect x="590" y="330" width="180" height="90" rx="16" fill="#1E293B" stroke="#64748B" strokeWidth={3} />
            <text x="680" y="384" textAnchor="middle" fill="#94A3B8" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              HEME DARAH
            </text>

            {/* Percikan fototoksik ke kulit */}
            {[0, 1, 2, 3, 4].map((p) => {
              const py = 300 - ((frame * 3 + p * 30) % 130);
              const px = 345 + p * 30;
              return <circle key={p} cx={px} cy={py} r="9" fill="#FB7185" opacity={0.85} />;
            })}

            <text x="405" y="535" textAnchor="middle" fill="#FDA4AF" fontFamily={FONT_BODY} fontSize="23" fontWeight="800">
              PORFIRIN BEREAKSI DENGAN SINAR UV & MERUSAK KULIT
            </text>
          </g>
        )}

        {/* === 9. KURU (Prion melipat abnormal memicu efek domino di otak) === */}
        {curse.id === "kuru" && (
          <g transform="translate(140, 260)">
            {/* Siluet otak bergaya bersih */}
            <path
              d="M 210 385 C 145 365 135 250 185 185 C 225 125 320 105 405 125 C 495 110 595 145 625 225 C 655 295 615 380 540 398 C 515 445 450 465 395 435 C 330 450 250 425 210 385 Z"
              fill="#1E2219"
              stroke="#E2F079"
              strokeWidth={4}
            />

            {/* Efek domino protein normal (biru) berubah jadi prion rusak (kuning-hijau) */}
            {[
              { x: 265, y: 245, turnAt: 10 },
              { x: 355, y: 210, turnAt: 22 },
              { x: 445, y: 235, turnAt: 34 },
              { x: 525, y: 280, turnAt: 46 },
              { x: 435, y: 335, turnAt: 56 },
              { x: 325, y: 330, turnAt: 66 },
            ].map((node, i) => {
              const infected = frame >= node.turnAt;
              const jx = infected ? Math.sin(frame * 1.5 + i) * 3 : 0;
              return (
                <g key={i} transform={`translate(${node.x + jx}, ${node.y})`}>
                  <circle
                    r={infected ? 32 : 24}
                    fill={infected ? "rgba(226, 240, 121, 0.2)" : "rgba(96, 165, 250, 0.14)"}
                  />
                  {infected ? (
                    <polygon
                      points="0,-20 18,-6 11,18 -11,18 -18,-6"
                      fill="#E2F079"
                      stroke="#3F6212"
                      strokeWidth={3}
                    />
                  ) : (
                    <circle r="16" fill="#60A5FA" stroke="#DBEAFE" strokeWidth={2.5} />
                  )}
                </g>
              );
            })}

            <text x="400" y="540" textAnchor="middle" fill="#ECFCCB" fontFamily={FONT_BODY} fontSize="24" fontWeight="800">
              REAKSI BERANTAI PROTEIN PRION MERUSAK JARINGAN OTAK
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
