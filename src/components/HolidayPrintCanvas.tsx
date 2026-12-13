import React from 'react';
import type {
  HostTier,
  PaperConfig,
  PrintMode,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  HOLIDAY_PALETTES,
  HolidayBackEmblem,
  HolidayCardHero,
  HolidayTagMotif,
} from './HolidayMotifs';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Scandinavian B&W pine & snowflake line art',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#666666]'],
  },
  {
    id: 'classic-holiday',
    name: 'Classic Holiday',
    description: 'Forest green & cranberry red serif frames',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B4332]', 'bg-[#9B2226]'],
  },
  {
    id: 'cozy-gingerbread',
    name: 'Cozy Gingerbread',
    description: 'Warm brown & cream holiday vector icons',
    isPro: true,
    swatchClasses: ['bg-[#FBF6EE]', 'bg-[#7F4F24]', 'bg-[#4F6D5A]'],
  },
  {
    id: 'evergreen-botanical',
    name: 'Evergreen Pine',
    description: 'Sage & emerald pine woodland botanical art',
    isPro: true,
    swatchClasses: ['bg-[#F4F8F5]', 'bg-[#1F513B]', 'bg-[#84A98C]'],
  },
];

// Assorted 4-motif distribution across 2×4 grid (2 of each motif, zero adjacent repeats)
const TAG_MOTIF_ORDER = [0, 1, 2, 3, 1, 0, 3, 2] as const;

/**
 * Splits text cleanly into 1 or 2 balanced lines without ellipsis truncation.
 * If text exceeds singleLineMax, breaks at the space nearest the midpoint
 * (or splits cleanly at midpoint for unbroken strings).
 */
function splitBalancedLines(text: string, singleLineMax: number): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return [];
  }
  if (cleaned.length <= singleLineMax) {
    return [cleaned];
  }

  const mid = cleaned.length / 2;
  let bestSpaceIdx = -1;
  let bestDist = Infinity;

  for (let i = 1; i < cleaned.length - 1; i += 1) {
    if (cleaned[i] === ' ') {
      const dist = Math.abs(i - mid);
      if (dist < bestDist) {
        bestDist = dist;
        bestSpaceIdx = i;
      }
    }
  }

  if (bestSpaceIdx !== -1) {
    return [cleaned.slice(0, bestSpaceIdx), cleaned.slice(bestSpaceIdx + 1)];
  }

  const hardSplit = Math.ceil(cleaned.length / 2);
  return [cleaned.slice(0, hardSplit), cleaned.slice(hardSplit)];
}

function getTagGreetingFontSize(lines: string[], isA4: boolean): number {
  const longest = lines.reduce((max, line) => Math.max(max, line.length), 0);
  if (lines.length === 1) {
    if (longest <= 12) return 13.5;
    if (longest <= 14) return isA4 ? 12 : 12.5;
    return isA4 ? 11 : 11.5;
  }
  if (longest <= 13) return 11.5;
  if (longest <= 16) return isA4 ? 10 : 10.5;
  if (longest <= 19) return isA4 ? 9 : 9.5;
  return 8.5;
}

function getCardGreetingFontSize(lines: string[]): number {
  const longest = lines.reduce((max, line) => Math.max(max, line.length), 0);
  if (lines.length === 1) {
    if (longest <= 16) return 28;
    return 24;
  }
  if (longest <= 16) return 24;
  return 21;
}

/**
 * Generates exact 8-point luggage gift tag polygon vertices with angled left shoulders
 * and crisp beveled right corners. Supports mathematically parallel inward inset offsets.
 */
function buildTagPolygonPoints(
  w: number,
  h: number,
  leftChamfer: number,
  rightChamfer: number,
  inset = 0
): string {
  const k = 2 - Math.SQRT2; // ~0.5858 for exact perpendicular parallel offset at 45 deg
  const lc = Math.max(4, leftChamfer - inset * k);
  const rc = Math.max(2, rightChamfer - inset * k);
  const x0 = inset;
  const y0 = inset;
  const x1 = w - inset;
  const y1 = h - inset;

  const pts: [number, number][] = [
    [x0 + lc, y0],
    [x1 - rc, y0],
    [x1, y0 + rc],
    [x1, y1 - rc],
    [x1 - rc, y1],
    [x0 + lc, y1],
    [x0, y1 - lc],
    [x0, y0 + lc],
  ];
  return pts.map(([px, py]) => `${px.toFixed(2)},${py.toFixed(2)}`).join(' ');
}

export interface HolidayPrintCanvasProps {
  mode: PrintMode;
  greeting: string;
  toName: string;
  fromName: string;
  tagToNames: string[];
  showGuides: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function HolidayPrintCanvas({
  mode,
  greeting,
  toName,
  fromName,
  tagToNames,
  showGuides,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: HolidayPrintCanvasProps) {
  const palette = HOLIDAY_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const midY = heightPt / 2;

  const effectiveGreeting = (greeting.trim() || 'Merry Christmas').slice(0, 28);
  const cleanTo = toName.trim().slice(0, 28);
  const cleanFrom = fromName.trim().slice(0, 18);
  const isA4 = paper.id === 'a4';

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  /* ----------------------------- 8-Up Tag Geometry ---------------------------- */
  const footerReserve = 20;
  const colGap = 16;
  const rowGap = 14;
  const tagW = (innerW - colGap) / 2;
  const tagH = (innerH - footerReserve - rowGap * 3) / 4;
  const leftChamfer = 26;
  const rightChamfer = 7;

  const outerTagPts = buildTagPolygonPoints(tagW, tagH, leftChamfer, rightChamfer, 0);
  const innerTagPts = buildTagPolygonPoints(tagW, tagH, leftChamfer, rightChamfer, 6.5);
  const innerGoldTagPts = buildTagPolygonPoints(tagW, tagH, leftChamfer, rightChamfer, 9.5);

  const tagGreetingLines = splitBalancedLines(effectiveGreeting, 16);
  const tagGreetingFontSize = getTagGreetingFontSize(tagGreetingLines, isA4);

  /* -------------------------- Half-Fold Card Geometry ------------------------- */
  const foldPad = 24;
  const cardX = innerX;
  const cardW = innerW;
  const cardH = midY - marginPt - foldPad;
  const frontY = midY + foldPad;
  const backY = foldPad; // inside 180-deg rotated top half -> maps cleanly to [36, midY - 24]

  const cardGreetingLines = splitBalancedLines(effectiveGreeting, 20);
  const cardGreetingFontSize = getCardGreetingFontSize(cardGreetingLines);

  const svgAriaLabel =
    mode === 'gift-tags'
      ? `${effectiveGreeting} - 8-Up Christmas Gift Tags Sheet (${paper.shortLabel})`
      : `${effectiveGreeting} - Half-Fold Christmas Greeting Card (${paper.shortLabel})`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={svgAriaLabel}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {mode === 'gift-tags' ? (
          <g>
            {/* 2×4 Tiled Vector Gift Tags */}
            {TAG_MOTIF_ORDER.map((motifIndex, tagIndex) => {
              const col = tagIndex % 2;
              const row = Math.floor(tagIndex / 2);
              const tx = innerX + col * (tagW + colGap);
              const ty = innerY + row * (tagH + rowGap);

              const resolvedTo = (tagToNames[tagIndex] ?? '').trim().slice(0, 16);

              const holeX = 20;
              const holeY = tagH / 2;
              const motifX = 72;
              const motifY = tagH / 2;
              const dividerX = 110;
              const textX = 122;
              const textRight = tagW - 14;
              const toLineStart = textX + 17;
              const fromLineStart = textX + 26;

              const greetingBaseY =
                tagGreetingLines.length === 1 ? tagH * 0.34 : tagH * 0.27;
              const toY = tagH * 0.62;
              const fromY = tagH * 0.80;
              const tagToFontSize = resolvedTo.length > 13 ? 8.5 : 9.5;
              const tagFromFontSize = cleanFrom.length > 14 ? 8 : 9;

              return (
                <g key={tagIndex} transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)})`}>
                  {/* Tag base shape */}
                  <polygon points={outerTagPts} fill={palette.tagFill} stroke="none" />

                  {/* Optional dashed cut outline */}
                  {showGuides ? (
                    <polygon
                      points={outerTagPts}
                      fill="none"
                      stroke={palette.guideStroke}
                      strokeWidth={0.75}
                      strokeDasharray="4 3"
                    />
                  ) : null}

                  {/* Inner theme frame */}
                  {themeId === 'ink-saver' ? (
                    <polygon
                      points={innerTagPts}
                      fill="none"
                      stroke={palette.frameOuter}
                      strokeWidth={0.8}
                    />
                  ) : (
                    <>
                      <polygon
                        points={innerTagPts}
                        fill="none"
                        stroke={palette.frameOuter}
                        strokeWidth={1.1}
                      />
                      <polygon
                        points={innerGoldTagPts}
                        fill="none"
                        stroke={palette.frameInner ?? palette.ruleStroke}
                        strokeWidth={0.55}
                      />
                    </>
                  )}

                  {/* Optional hole-punch circle & reinforcement ring */}
                  {showGuides ? (
                    <g>
                      <circle
                        cx={holeX}
                        cy={holeY}
                        r={9.5}
                        fill="none"
                        stroke={palette.ruleStroke}
                        strokeWidth={0.65}
                      />
                      <circle
                        cx={holeX}
                        cy={holeY}
                        r={5.5}
                        fill="#FFFFFF"
                        stroke={palette.guideStroke}
                        strokeWidth={0.85}
                      />
                    </g>
                  ) : null}

                  {/* Holiday vector motif */}
                  <HolidayTagMotif
                    themeId={themeId}
                    motifIndex={motifIndex}
                    cx={motifX}
                    cy={motifY}
                    scale={0.9}
                  />

                  {/* Subtle vertical hairline separator */}
                  <line
                    x1={dividerX}
                    y1={24}
                    x2={dividerX}
                    y2={tagH - 24}
                    stroke={palette.ruleStroke}
                    strokeWidth={0.55}
                  />

                  {/* Greeting headline (1–2 wrapped lines) */}
                  {tagGreetingLines.map((line, lineIdx) => (
                    <text
                      key={lineIdx}
                      x={textX}
                      y={greetingBaseY + lineIdx * 15}
                      fill={
                        themeId === 'classic-holiday'
                          ? palette.accentPrimary
                          : palette.primaryInk
                      }
                      fontFamily={palette.displayFont}
                      fontSize={tagGreetingFontSize}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      {line}
                    </text>
                  ))}

                  {/* To field */}
                  <text
                    x={textX}
                    y={toY}
                    fill={palette.mutedInk}
                    fontFamily={palette.metaFont}
                    fontSize={7}
                    fontWeight={700}
                    letterSpacing={0.5}
                    dominantBaseline="alphabetic"
                  >
                    TO
                  </text>
                  <line
                    x1={toLineStart}
                    y1={toY + 1.5}
                    x2={textRight}
                    y2={toY + 1.5}
                    stroke={palette.ruleStroke}
                    strokeWidth={0.6}
                  />
                  {resolvedTo ? (
                    <text
                      x={(toLineStart + textRight) / 2}
                      y={toY - 1.5}
                      fill={palette.primaryInk}
                      fontFamily={palette.bodyFont}
                      fontSize={tagToFontSize}
                      fontWeight={600}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {resolvedTo}
                    </text>
                  ) : null}

                  {/* From field */}
                  <text
                    x={textX}
                    y={fromY}
                    fill={palette.mutedInk}
                    fontFamily={palette.metaFont}
                    fontSize={7}
                    fontWeight={700}
                    letterSpacing={0.5}
                    dominantBaseline="alphabetic"
                  >
                    FROM
                  </text>
                  <line
                    x1={fromLineStart}
                    y1={fromY + 1.5}
                    x2={textRight}
                    y2={fromY + 1.5}
                    stroke={palette.ruleStroke}
                    strokeWidth={0.6}
                  />
                  {cleanFrom ? (
                    <text
                      x={(fromLineStart + textRight) / 2}
                      y={fromY - 1.5}
                      fill={palette.secondaryInk}
                      fontFamily={palette.bodyFont}
                      fontSize={tagFromFontSize}
                      fontWeight={400}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {cleanFrom}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* Sheet Footer (non-colliding 3-slot alignment) */}
            <text
              x={innerX}
              y={innerY + innerH - 3}
              fill={palette.mutedInk}
              fontFamily={palette.metaFont}
              fontSize={7.5}
              dominantBaseline="alphabetic"
            >
              {`8-Up Christmas Gift Tags · ${paper.shortLabel}`}
            </text>

            {showFreeWatermark ? (
              <text
                x={centerX}
                y={innerY + innerH - 3}
                fill="#999999"
                fontFamily={palette.bodyFont}
                fontSize={8}
                fontWeight={400}
                letterSpacing={0.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                PrintReadyTool.com
              </text>
            ) : null}

            <text
              x={innerX + innerW}
              y={innerY + innerH - 3}
              fill={palette.mutedInk}
              fontFamily={palette.metaFont}
              fontSize={7.5}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {showGuides ? 'Cut dashed lines · Punch holes' : '100% Vector Sheet'}
            </text>
          </g>
        ) : (
          <g>
            {/* ================= HALF-FOLD GREETING CARD ================= */}

            {/* Horizontal Midpoint Fold Guide (y = height / 2) */}
            {showGuides ? (
              <g>
                <line
                  x1={innerX}
                  y1={midY}
                  x2={innerX + innerW}
                  y2={midY}
                  stroke={palette.guideStroke}
                  strokeWidth={0.75}
                  strokeDasharray="6 4"
                />
                {/* Outer edge score tick marks */}
                <line
                  x1={10}
                  y1={midY}
                  x2={26}
                  y2={midY}
                  stroke={palette.guideStroke}
                  strokeWidth={0.75}
                />
                <line
                  x1={widthPt - 26}
                  y1={midY}
                  x2={widthPt - 10}
                  y2={midY}
                  stroke={palette.guideStroke}
                  strokeWidth={0.75}
                />
                <text
                  x={innerX + innerW}
                  y={midY - 5}
                  fill={palette.guideStroke}
                  fontFamily={palette.metaFont}
                  fontSize={7}
                  letterSpacing={0.8}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  FOLD LINE
                </text>
              </g>
            ) : null}

            {/* TOP PANEL: BACK COVER (Rotated 180 deg for upright back after top-fold) */}
            <g transform={`rotate(180 ${centerX} ${midY / 2})`}>
              {/* Subtle back panel frame matching front geometry */}
              {themeId === 'classic-holiday' || themeId === 'evergreen-botanical' ? (
                <>
                  <rect
                    x={cardX}
                    y={backY}
                    width={cardW}
                    height={cardH}
                    fill="none"
                    stroke={palette.frameOuter}
                    strokeWidth={1.1}
                  />
                  <rect
                    x={cardX + 5}
                    y={backY + 5}
                    width={cardW - 10}
                    height={cardH - 10}
                    fill="none"
                    stroke={palette.frameInner ?? '#84A98C'}
                    strokeWidth={0.5}
                  />
                </>
              ) : themeId === 'cozy-gingerbread' ? (
                <rect
                  x={cardX + 5}
                  y={backY + 5}
                  width={cardW - 10}
                  height={cardH - 10}
                  fill="none"
                  stroke={palette.frameOuter}
                  strokeWidth={0.85}
                  strokeDasharray="3 3"
                />
              ) : (
                <rect
                  x={cardX}
                  y={backY}
                  width={cardW}
                  height={cardH}
                  fill="none"
                  stroke={palette.ruleStroke}
                  strokeWidth={0.65}
                />
              )}

              {/* Back minimalist holiday emblem */}
              <HolidayBackEmblem
                themeId={themeId}
                cx={centerX}
                cy={backY + cardH * 0.43}
              />

              {/* Subtle centered hairline rule */}
              <line
                x1={centerX - 24}
                y1={backY + cardH * 0.59}
                x2={centerX + 24}
                y2={backY + cardH * 0.59}
                stroke={palette.ruleStroke}
                strokeWidth={0.7}
              />

              {/* Back colophon line */}
              <text
                x={centerX}
                y={backY + cardH * 0.67}
                fill={palette.secondaryInk}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontStyle={themeId === 'classic-holiday' ? 'italic' : 'normal'}
                letterSpacing={0.3}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {cleanFrom ? `From ${cleanFrom}` : 'Holiday Stationery Edition'}
              </text>

              {/* Conditional Free-Tier Centered Footer Watermark on Back Panel */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={backY + cardH - 14}
                  fill="#999999"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}
            </g>

            {/* BOTTOM PANEL: FRONT COVER (Upright) */}
            <g>
              {themeId === 'classic-holiday' || themeId === 'evergreen-botanical' ? (
                <>
                  <rect
                    x={cardX}
                    y={frontY}
                    width={cardW}
                    height={cardH}
                    fill="none"
                    stroke={palette.frameOuter}
                    strokeWidth={1.55}
                  />
                  <rect
                    x={cardX + 5.5}
                    y={frontY + 5.5}
                    width={cardW - 11}
                    height={cardH - 11}
                    fill="none"
                    stroke={palette.frameInner ?? '#84A98C'}
                    strokeWidth={0.65}
                  />
                  {/* Corner diamond accents */}
                  {[
                    [cardX + 14, frontY + 14],
                    [cardX + cardW - 14, frontY + 14],
                    [cardX + 14, frontY + cardH - 14],
                    [cardX + cardW - 14, frontY + cardH - 14],
                  ].map(([dx, dy], idx) => (
                    <polygon
                      key={idx}
                      points={`${dx},${dy - 3} ${dx + 3},${dy} ${dx},${dy + 3} ${dx - 3},${dy}`}
                      fill={palette.accentSecondary}
                    />
                  ))}
                </>
              ) : themeId === 'cozy-gingerbread' ? (
                <>
                  <rect
                    x={cardX}
                    y={frontY}
                    width={cardW}
                    height={cardH}
                    fill="none"
                    stroke={palette.frameOuter}
                    strokeWidth={1.1}
                  />
                  <rect
                    x={cardX + 6}
                    y={frontY + 6}
                    width={cardW - 12}
                    height={cardH - 12}
                    fill="none"
                    stroke={palette.frameInner ?? '#B07D4F'}
                    strokeWidth={0.85}
                    strokeDasharray="3 3"
                  />
                  {/* Sage corner dots */}
                  {[
                    [cardX + 15, frontY + 15],
                    [cardX + cardW - 15, frontY + 15],
                    [cardX + 15, frontY + cardH - 15],
                    [cardX + cardW - 15, frontY + cardH - 15],
                  ].map(([dx, dy], idx) => (
                    <circle key={idx} cx={dx} cy={dy} r={2.2} fill="#4F6D5A" />
                  ))}
                </>
              ) : (
                <rect
                  x={cardX}
                  y={frontY}
                  width={cardW}
                  height={cardH}
                  fill="none"
                  stroke={palette.frameOuter}
                  strokeWidth={0.95}
                />
              )}

              {/* Hero Vector Centerpiece Illustration */}
              <HolidayCardHero
                themeId={themeId}
                cx={centerX}
                cy={frontY + cardH * 0.34}
              />

              {/* Greeting Headline (1–2 centered lines) */}
              {cardGreetingLines.map((line, lineIdx) => (
                <text
                  key={lineIdx}
                  x={centerX}
                  y={
                    frontY +
                    cardH * (cardGreetingLines.length === 1 ? 0.67 : 0.63) +
                    lineIdx * 28
                  }
                  fill={
                    themeId === 'classic-holiday'
                      ? palette.accentPrimary
                      : palette.primaryInk
                  }
                  fontFamily={palette.displayFont}
                  fontSize={cardGreetingFontSize}
                  fontWeight={700}
                  letterSpacing={themeId === 'ink-saver' ? 0.8 : 0.3}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              ))}

              {/* Refined center accent rule */}
              <line
                x1={centerX - 42}
                y1={frontY + cardH * 0.77}
                x2={centerX - 8}
                y2={frontY + cardH * 0.77}
                stroke={palette.ruleStroke}
                strokeWidth={0.75}
              />
              <polygon
                points={`${centerX},${frontY + cardH * 0.77 - 2.6} ${centerX + 2.6},${frontY + cardH * 0.77} ${centerX},${frontY + cardH * 0.77 + 2.6} ${centerX - 2.6},${frontY + cardH * 0.77}`}
                fill={palette.accentSecondary}
              />
              <line
                x1={centerX + 8}
                y1={frontY + cardH * 0.77}
                x2={centerX + 42}
                y2={frontY + cardH * 0.77}
                stroke={palette.ruleStroke}
                strokeWidth={0.75}
              />

              {/* Personalized To / From signature block */}
              {cleanTo || cleanFrom ? (
                <g>
                  {cleanTo ? (
                    <text
                      x={centerX}
                      y={frontY + cardH * (cleanFrom ? 0.85 : 0.88)}
                      fill={palette.primaryInk}
                      fontFamily={palette.bodyFont}
                      fontSize={12}
                      fontWeight={600}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {`For ${cleanTo}`}
                    </text>
                  ) : null}
                  {cleanFrom ? (
                    <text
                      x={centerX}
                      y={frontY + cardH * (cleanTo ? 0.92 : 0.88)}
                      fill={palette.secondaryInk}
                      fontFamily={palette.bodyFont}
                      fontSize={10.5}
                      fontStyle={themeId === 'classic-holiday' ? 'italic' : 'normal'}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {`With warm wishes, ${cleanFrom}`}
                    </text>
                  ) : null}
                </g>
              ) : (
                <text
                  x={centerX}
                  y={frontY + cardH * 0.88}
                  fill={palette.secondaryInk}
                  fontFamily={palette.bodyFont}
                  fontSize={11}
                  fontStyle={themeId === 'classic-holiday' ? 'italic' : 'normal'}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Wishing you warmth &amp; joy this holiday season
                </text>
              )}
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
