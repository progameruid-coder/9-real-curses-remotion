import React from "react";
import { CurseId } from "../data/curses";
import { FONT_BODY } from "./CinematicOverlay";

interface CharacterProps {
  id: CurseId;
  frame: number;
  walk?: boolean;
  scale?: number;
  label?: string;
  accent?: string;
  uid?: string;
}

export const Character: React.FC<CharacterProps> = ({
  id,
  frame,
  walk = false,
  scale = 1,
  label,
  accent = "#F5B971",
  uid = "main",
}) => {
  const breathe = Math.sin(frame / 14) * 3;
  const walkCycle = walk ? Math.sin(frame / 4.5) : 0;
  const walkBob = walk ? Math.abs(Math.cos(frame / 4.5)) * 10 : 0;
  const legLeftRot = walkCycle * 20;
  const legRightRot = -walkCycle * 20;
  const armLeftRot = -walkCycle * 16;
  const armRightRot = walkCycle * 16;

  // Kedipan mata berkala
  const blinkPhase = (frame + id.length * 19) % 105;
  const isBlinking = blinkPhase > 99;

  // Gemetar halus khusus Kuru
  const kuruJitterX = id === "kuru" ? Math.sin(frame * 1.9) * 2.5 : 0;
  const kuruJitterY = id === "kuru" ? Math.cos(frame * 2.3) * 1.8 : 0;

  // Skala tubuh lebih tinggi khusus Gigantisme
  const bodyStretchY = id === "gigantism" ? 1.16 : 1;

  // Warna kulit & jas per karakter
  const palette: Record<
    CurseId,
    { skin: string; coat: string; coatDark: string; pants: string }
  > = {
    "water-allergy": {
      skin: "#F1C7B2",
      coat: "#1E3A5F",
      coatDark: "#142742",
      pants: "#111827",
    },
    gigantism: {
      skin: "#EFC6A8",
      coat: "#4A3222",
      coatDark: "#332116",
      pants: "#231914",
    },
    hypertrichosis: {
      skin: "#D9B39B",
      coat: "#3B2645",
      coatDark: "#26172E",
      pants: "#191321",
    },
    pica: {
      skin: "#EBC1A5",
      coat: "#5C301E",
      coatDark: "#3E1F13",
      pants: "#1F1815",
    },
    cip: {
      skin: "#F0C5B0",
      coat: "#5A1E24",
      coatDark: "#3D1318",
      pants: "#17171C",
    },
    scid: {
      skin: "#F3D3C4",
      coat: "#D8E8F2",
      coatDark: "#A9C5D9",
      pants: "#8CAEC7",
    },
    "tree-man": {
      skin: "#DCB296",
      coat: "#1E3F2C",
      coatDark: "#13291D",
      pants: "#141D17",
    },
    porphyria: {
      skin: "#E6DCE0",
      coat: "#2B1018",
      coatDark: "#19080D",
      pants: "#120A0D",
    },
    kuru: {
      skin: "#D8B398",
      coat: "#272923",
      coatDark: "#191B16",
      pants: "#141512",
    },
  };

  const c = palette[id];
  const gradId = `aura-${id}-${uid}`;
  const glassId = `glass-${id}-${uid}`;

  return (
    <div
      style={{
        position: "relative",
        width: 360,
        height: 540,
        transform: `scale(${scale})`,
        transformOrigin: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            top: id === "gigantism" ? -38 : 14,
            padding: "8px 20px",
            borderRadius: 10,
            background: "rgba(10, 10, 14, 0.82)",
            border: `2px solid ${accent}`,
            color: "#FFFFFF",
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2,
            whiteSpace: "nowrap",
            boxShadow: `0 0 18px ${accent}55`,
          }}
        >
          {label}
        </div>
      )}

      <svg
        width="360"
        height="520"
        viewBox="0 0 360 520"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#7DD3FC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Bayangan lantai */}
        <ellipse
          cx="180"
          cy="486"
          rx={id === "gigantism" ? 96 : 74}
          ry="16"
          fill="rgba(0,0,0,0.6)"
        />

        {/* Aura lembut di belakang karakter */}
        <circle cx="180" cy="270" r="155" fill={`url(#${gradId})`} />

        {/* Grup utama karakter */}
        <g
          transform={`translate(${kuruJitterX}, ${
            -walkBob + kuruJitterY
          }) scale(1, ${bodyStretchY})`}
          style={{ transformOrigin: "180px 486px" }}
        >
          {/* Jubah belakang khusus Porphyria */}
          {id === "porphyria" && (
            <path
              d={`M 122 215 L 82 462 Q 180 ${475 + Math.sin(frame / 10) * 6} 278 462 L 238 215 Z`}
              fill="#4C0E1E"
              stroke="#1C060B"
              strokeWidth={4}
            />
          )}

          {/* Kaki kiri */}
          <g transform={`rotate(${legLeftRot}, 158, 365)`}>
            <rect x="142" y="362" width="30" height="106" rx="14" fill={c.pants} />
            <path
              d="M 136 462 Q 158 456 176 468 L 176 482 L 130 482 Z"
              fill="#0B0B0E"
            />
          </g>

          {/* Kaki kanan */}
          <g transform={`rotate(${legRightRot}, 202, 365)`}>
            <rect x="188" y="362" width="30" height="106" rx="14" fill={c.pants} />
            <path
              d="M 184 468 Q 202 456 226 462 L 230 482 L 184 482 Z"
              fill="#0B0B0E"
            />
          </g>

          {/* Lengan kiri */}
          <g transform={`rotate(${armLeftRot}, 128, 240)`}>
            <rect
              x="104"
              y="232"
              width="28"
              height="122"
              rx="14"
              fill={c.coatDark}
            />
            <circle cx="118" cy="356" r="14" fill={c.skin} />

            {/* Atribut khusus tangan kiri */}
            {id === "cip" && (
              <>
                {/* Perban di lengan */}
                <rect x="103" y="295" width="30" height="24" rx="4" fill="#F8FAFC" />
                <line x1="103" y1="307" x2="133" y2="307" stroke="#CBD5E1" strokeWidth={2} />
                {/* Api kecil menyentuh jari tanpa reaksi nyeri */}
                <g transform={`translate(105, ${356 + Math.sin(frame / 3) * 3})`}>
                  <path
                    d="M 12 22 C -2 12 4 -4 12 -14 C 20 -4 26 12 12 22 Z"
                    fill="#F97316"
                  />
                  <path
                    d="M 12 19 C 5 12 8 2 12 -5 C 16 2 19 12 12 19 Z"
                    fill="#FDE047"
                  />
                </g>
              </>
            )}

            {id === "tree-man" && (
              <g fill="#5C3D24" stroke="#362213" strokeWidth={3}>
                <path d="M 108 340 L 82 372 L 94 378 L 116 355 Z" />
                <path d="M 118 352 L 106 392 L 118 394 L 128 360 Z" />
                <path d="M 100 358 L 76 352 L 78 362 L 102 368 Z" />
              </g>
            )}

            {id === "hypertrichosis" && (
              <path
                d="M 104 348 L 112 372 L 120 356 L 128 372 L 132 348 Z"
                fill="#3E2B22"
              />
            )}
          </g>

          {/* Lengan kanan */}
          <g transform={`rotate(${armRightRot}, 232, 240)`}>
            <rect
              x="228"
              y="232"
              width="28"
              height="122"
              rx="14"
              fill={c.coatDark}
            />
            <circle cx="242" cy="356" r="14" fill={c.skin} />

            {/* Atribut khusus tangan kanan */}
            {id === "water-allergy" && (
              <g>
                {/* Gagang & payung */}
                <line
                  x1="242"
                  y1="355"
                  x2="242"
                  y2="78"
                  stroke="#94A3B8"
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <path
                  d="M 92 108 Q 180 28 268 108 Q 238 96 210 108 Q 180 96 150 108 Q 122 96 92 108 Z"
                  fill="#1D4ED8"
                  stroke="#0F172A"
                  strokeWidth={4}
                />
                <path
                  d="M 150 108 Q 180 42 210 108"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth={3}
                  opacity={0.7}
                />
                {/* Tetesan hujan menghantam payung */}
                {[0, 1, 2, 3, 4].map((d) => {
                  const dy = ((frame * 9 + d * 34) % 95) - 20;
                  const dx = 115 + d * 34;
                  return (
                    <line
                      key={d}
                      x1={dx}
                      y1={dy}
                      x2={dx - 4}
                      y2={dy + 16}
                      stroke="#93C5FD"
                      strokeWidth={3}
                      strokeLinecap="round"
                      opacity={0.85}
                    />
                  );
                })}
              </g>
            )}

            {id === "pica" && (
              <g transform="translate(242, 344) rotate(-32)">
                {/* Garpu + paku besi */}
                <rect x="-3" y="-44" width="6" height="54" rx="2" fill="#CBD5E1" />
                <rect x="-10" y="-58" width="4" height="18" fill="#CBD5E1" />
                <rect x="-2" y="-58" width="4" height="18" fill="#CBD5E1" />
                <rect x="6" y="-58" width="4" height="18" fill="#CBD5E1" />
                <rect x="-18" y="-56" width="36" height="6" rx="2" fill="#94A3B8" />
                <rect x="16" y="-61" width="6" height="16" rx="2" fill="#64748B" />
              </g>
            )}

            {id === "tree-man" && (
              <g fill="#5C3D24" stroke="#362213" strokeWidth={3}>
                <path d="M 244 342 L 278 368 L 268 378 L 236 356 Z" />
                <path d="M 238 352 L 254 394 L 242 396 L 228 360 Z" />
                <path d="M 256 356 L 284 348 L 282 358 L 254 366 Z" />
              </g>
            )}

            {id === "porphyria" && (
              <g transform={`translate(244, ${362 + Math.sin(frame / 10) * 3})`}>
                {/* Lentera Victorian */}
                <circle
                  cx="0"
                  cy="24"
                  r="42"
                  fill="rgba(251, 191, 36, 0.28)"
                />
                <path d="M -10 2 L 10 2 L 14 42 L -14 42 Z" fill="#1F2937" stroke="#D97706" strokeWidth={2.5} />
                <rect x="-7" y="10" width="14" height="24" rx="3" fill="#FDE68A" />
                <circle cx="0" cy="22" r="5" fill="#FFFFFF" />
              </g>
            )}
          </g>

          {/* Tubuh / Jas */}
          <g transform={`translate(0, ${breathe})`}>
            <path
              d="M 126 226 Q 180 212 234 226 L 242 372 Q 180 382 118 372 Z"
              fill={c.coat}
              stroke="rgba(0,0,0,0.35)"
              strokeWidth={3}
            />

            {/* Kemeja & kerah V */}
            <path d="M 162 222 L 180 284 L 198 222 Z" fill="#F1F5F9" />
            <path d="M 162 222 L 146 266 L 180 284 Z" fill={c.coatDark} />
            <path d="M 198 222 L 214 266 L 180 284 Z" fill={c.coatDark} />

            {/* Dasi kupu-kupu khusus Gigantisme & Kuru */}
            {(id === "gigantism" || id === "kuru") && (
              <g transform="translate(180, 236)">
                <polygon points="-16,-8 0,0 -16,8" fill="#B91C1C" />
                <polygon points="16,-8 0,0 16,8" fill="#B91C1C" />
                <circle cx="0" cy="0" r="4.5" fill="#7F1D1D" />
              </g>
            )}

            {/* Kerah tinggi drakula khusus Porphyria */}
            {id === "porphyria" && (
              <path
                d="M 134 228 L 116 176 L 154 206 L 206 206 L 244 176 L 226 228 Z"
                fill="#7F1D1D"
                stroke="#2B090E"
                strokeWidth={3}
              />
            )}

            {/* Kancing jas */}
            <circle cx="180" cy="306" r="4" fill="#D4AF37" opacity={0.85} />
            <circle cx="180" cy="332" r="4" fill="#D4AF37" opacity={0.85} />

            {/* Penggaris perbandingan tinggi khusus Gigantisme */}
            {id === "gigantism" && (
              <g transform="translate(62, 286)" opacity={0.85}>
                <rect x="0" y="0" width="16" height="145" rx="3" fill="#F5B971" />
                {[15, 35, 55, 75, 95, 115, 135].map((tick) => (
                  <line
                    key={tick}
                    x1="0"
                    y1={tick}
                    x2={tick % 20 === 15 ? 10 : 6}
                    y2={tick}
                    stroke="#3B2314"
                    strokeWidth={2}
                  />
                ))}
              </g>
            )}

            {/* Leher */}
            <rect x="166" y="196" width="28" height="32" rx="8" fill={c.skin} />

            {/* Kepala */}
            <g transform="translate(180, 162)">
              {/* Surai rambut tebal di belakang kepala khusus Hypertrichosis */}
              {id === "hypertrichosis" && (
                <path
                  d="M -68 -10 C -74 -58 -36 -74 0 -72 C 36 -74 74 -58 68 -10 C 74 28 50 58 0 60 C -50 58 -74 28 -68 -10 Z"
                  fill="#3B281F"
                />
              )}

              {/* Rambut standar */}
              {id !== "hypertrichosis" && id !== "scid" && (
                <path
                  d="M -52 -6 C -54 -56 -22 -64 0 -64 C 26 -64 54 -52 52 -6 C 36 -26 -36 -26 -52 -6 Z"
                  fill={id === "porphyria" ? "#111827" : "#2D1E17"}
                />
              )}

              {/* Telinga */}
              <circle cx="-48" cy="2" r="11" fill={c.skin} />
              <circle cx="48" cy="2" r="11" fill={c.skin} />

              {/* Wajah */}
              <ellipse cx="0" cy="2" rx="46" ry="50" fill={c.skin} />

              {/* Bulu wajah halus khusus Hypertrichosis */}
              {id === "hypertrichosis" && (
                <g fill="#4E3529" opacity={0.85}>
                  <path d="M -46 -12 Q -24 -22 -6 -8 Q -24 22 -44 18 Z" />
                  <path d="M 46 -12 Q 24 -22 6 -8 Q 24 22 44 18 Z" />
                  <path d="M -38 22 Q 0 56 38 22 Q 0 36 -38 22 Z" />
                  <path d="M -28 -36 Q 0 -20 28 -36 Q 0 -52 -28 -36 Z" />
                </g>
              )}

              {/* Ruam merah berdenyut khusus Alergi Air */}
              {id === "water-allergy" && (
                <g opacity={0.65 + Math.sin(frame / 6) * 0.25}>
                  <circle cx="-24" cy="14" r="9" fill="#EF4444" />
                  <circle cx="-13" cy="24" r="5" fill="#F87171" />
                  <circle cx="26" cy="12" r="8" fill="#EF4444" />
                  <circle cx="18" cy="22" r="4.5" fill="#F87171" />
                </g>
              )}

              {/* Topeng tawa retak bergaya teatrikal khusus Kuru */}
              {id === "kuru" && (
                <g>
                  <ellipse
                    cx="0"
                    cy="4"
                    rx="44"
                    ry="48"
                    fill="#F3F0E6"
                    stroke="#A39E93"
                    strokeWidth={2.5}
                  />
                  {/* Retakan halus */}
                  <path
                    d="M 14 -40 L 8 -18 L 22 -4 L 16 14"
                    fill="none"
                    stroke="#57534E"
                    strokeWidth={2}
                  />
                  <path
                    d="M -28 24 L -16 32 L -20 44"
                    fill="none"
                    stroke="#57534E"
                    strokeWidth={1.8}
                  />
                </g>
              )}

              {/* Mata */}
              {isBlinking ? (
                <>
                  <line x1="-24" y1="-4" x2="-10" y2="-4" stroke="#18181B" strokeWidth={3.5} strokeLinecap="round" />
                  <line x1="10" y1="-4" x2="24" y2="-4" stroke="#18181B" strokeWidth={3.5} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle
                    cx="-17"
                    cy="-4"
                    r="6.5"
                    fill={id === "hypertrichosis" ? "#F59E0B" : "#18181B"}
                  />
                  <circle
                    cx="17"
                    cy="-4"
                    r="6.5"
                    fill={id === "hypertrichosis" ? "#F59E0B" : "#18181B"}
                  />
                  <circle cx="-15" cy="-6" r="2" fill="#FFFFFF" />
                  <circle cx="19" cy="-6" r="2" fill="#FFFFFF" />
                </>
              )}

              {/* Alis */}
              <path
                d={
                  id === "water-allergy" || id === "porphyria"
                    ? "M -28 -16 Q -18 -22 -8 -14"
                    : "M -28 -18 Q -18 -22 -8 -18"
                }
                fill="none"
                stroke="#271D18"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <path
                d={
                  id === "water-allergy" || id === "porphyria"
                    ? "M 8 -14 Q 18 -22 28 -16"
                    : "M 8 -18 Q 18 -22 28 -18"
                }
                fill="none"
                stroke="#271D18"
                strokeWidth={3.5}
                strokeLinecap="round"
              />

              {/* Mulut */}
              {id === "kuru" ? (
                <path
                  d="M -22 18 Q 0 38 22 18 Q 0 26 -22 18 Z"
                  fill="#18181B"
                />
              ) : id === "pica" ? (
                <ellipse cx="0" cy="22" rx="10" ry="8" fill="#3B1D1D" />
              ) : id === "cip" ? (
                <line
                  x1="-12"
                  y1="22"
                  x2="12"
                  y2="22"
                  stroke="#3F2E27"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M -12 24 Q 0 18 12 24"
                  fill="none"
                  stroke="#3F2E27"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />
              )}

              {/* Helm gelembung steril + patogen memantul khusus SCID */}
              {id === "scid" && (
                <g>
                  <circle
                    cx="0"
                    cy="0"
                    r="68"
                    fill={`url(#${glassId})`}
                    stroke="#7DD3FC"
                    strokeWidth={3.5}
                  />
                  {/* Kilau kaca melengkung */}
                  <path
                    d="M -42 -36 A 54 54 0 0 1 -6 -54"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={5}
                    strokeLinecap="round"
                    opacity={0.75}
                  />
                  {/* Cincin leher helm */}
                  <rect
                    x="-40"
                    y="52"
                    width="80"
                    height="14"
                    rx="7"
                    fill="#38BDF8"
                    stroke="#0284C7"
                    strokeWidth={2.5}
                  />
                  {/* Kuman melayang di luar helm */}
                  {[0, 1, 2].map((b) => {
                    const ang = frame / 22 + b * 2.1;
                    const bx = Math.cos(ang) * 90;
                    const by = Math.sin(ang) * 76;
                    return (
                      <g key={b} transform={`translate(${bx}, ${by})`}>
                        <circle r="7" fill="#4ADE80" opacity={0.9} />
                        <circle r="3" fill="#DCFCE7" />
                      </g>
                    );
                  })}
                </g>
              )}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
