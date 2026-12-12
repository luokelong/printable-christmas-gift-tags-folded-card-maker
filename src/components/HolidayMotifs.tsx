import React from 'react';
import type { ThemeId } from '../types/print';

export interface HolidayPalette {
  pageFill: string;
  tagFill: string;
  primaryInk: string;
  secondaryInk: string;
  mutedInk: string;
  accentPrimary: string;
  accentSecondary: string;
  frameOuter: string;
  frameInner: string | null;
  guideStroke: string;
  ruleStroke: string;
  displayFont: string;
  bodyFont: string;
  metaFont: string;
}

export const HOLIDAY_PALETTES: Record<ThemeId, HolidayPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    tagFill: '#FFFFFF',
    primaryInk: '#111111',
    secondaryInk: '#3F3F46',
    mutedInk: '#666666',
    accentPrimary: '#111111',
    accentSecondary: '#4A4A4A',
    frameOuter: '#111111',
    frameInner: null,
    guideStroke: '#71717A',
    ruleStroke: '#A1A1AA',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'classic-holiday': {
    pageFill: '#FFFFFF',
    tagFill: '#FFFFFF',
    primaryInk: '#1B4332',
    secondaryInk: '#3D5A4C',
    mutedInk: '#6B7C73',
    accentPrimary: '#9B2226',
    accentSecondary: '#B08938',
    frameOuter: '#1B4332',
    frameInner: '#B08938',
    guideStroke: '#7A8C82',
    ruleStroke: '#C5B89A',
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
  },
  'cozy-gingerbread': {
    pageFill: '#FBF6EE',
    tagFill: '#FBF6EE',
    primaryInk: '#4A2C16',
    secondaryInk: '#7F4F24',
    mutedInk: '#8C6D53',
    accentPrimary: '#7F4F24',
    accentSecondary: '#4F6D5A',
    frameOuter: '#9C6B3F',
    frameInner: '#C9A882',
    guideStroke: '#9A8470',
    ruleStroke: '#CBB195',
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'evergreen-botanical': {
    pageFill: '#F4F8F5',
    tagFill: '#F4F8F5',
    primaryInk: '#143628',
    secondaryInk: '#2D5A43',
    mutedInk: '#527362',
    accentPrimary: '#1F513B',
    accentSecondary: '#6B9071',
    frameOuter: '#2D5A43',
    frameInner: '#84A98C',
    guideStroke: '#6A8476',
    ruleStroke: '#B5CBB9',
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
};

/* -------------------------------------------------------------------------- */
/*  INK SAVER MOTIFS (Scandinavian B&W Line Art — Ultra-Low Ink)              */
/* -------------------------------------------------------------------------- */

function InkPineTree() {
  return (
    <g>
      {/* Top star */}
      <line x1={0} y1={-28} x2={0} y2={-21} stroke="#111111" strokeWidth={1.1} strokeLinecap="round" />
      <line x1={-3.5} y1={-24.5} x2={3.5} y2={-24.5} stroke="#111111" strokeWidth={1.1} strokeLinecap="round" />
      {/* Layered Scandinavian pine silhouette */}
      <polygon
        points="0,-19 10,-6 5,-6 15,7 8,7 20,20 -20,20 -8,7 -15,7 -5,-6 -10,-6"
        fill="none"
        stroke="#111111"
        strokeWidth={1.25}
        strokeLinejoin="round"
      />
      {/* Central trunk spine & minimalist geometric stitch lines */}
      <line x1={0} y1={-15} x2={0} y2={26} stroke="#111111" strokeWidth={1.1} strokeLinecap="round" />
      <line x1={-4} y1={-9} x2={4} y2={-9} stroke="#111111" strokeWidth={0.85} strokeLinecap="round" />
      <line x1={-7} y1={1} x2={7} y2={1} stroke="#111111" strokeWidth={0.85} strokeLinecap="round" />
      <line x1={-11} y1={13} x2={11} y2={13} stroke="#111111" strokeWidth={0.85} strokeLinecap="round" />
      {/* Base */}
      <line x1={-7} y1={26} x2={7} y2={26} stroke="#111111" strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function InkSnowflake() {
  const angles = [0, 45, 90, 135];
  return (
    <g>
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line
            x1={0}
            y1={-25}
            x2={0}
            y2={25}
            stroke="#111111"
            strokeWidth={1.15}
            strokeLinecap="round"
          />
          <polyline
            points="-5,-17 0,-12 5,-17"
            fill="none"
            stroke="#111111"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="-5,17 0,12 5,17"
            fill="none"
            stroke="#111111"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <polygon
        points="0,-5.5 5.5,0 0,5.5 -5.5,0"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth={1.1}
      />
    </g>
  );
}

function InkNordicStar() {
  return (
    <g>
      {/* Primary 4-point star */}
      <polygon
        points="0,-26 5.5,-5.5 26,0 5.5,5.5 0,26 -5.5,5.5 -26,0 -5.5,-5.5"
        fill="none"
        stroke="#111111"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      {/* Diagonal secondary rays */}
      <line x1={-15} y1={-15} x2={15} y2={15} stroke="#111111" strokeWidth={0.95} strokeLinecap="round" />
      <line x1={15} y1={-15} x2={-15} y2={15} stroke="#111111" strokeWidth={0.95} strokeLinecap="round" />
      {/* Inner diamond */}
      <polygon
        points="0,-10 10,0 0,10 -10,0"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth={0.95}
      />
      <circle cx={0} cy={0} r={2.2} fill="#111111" />
      {/* Corner dots */}
      <circle cx={-18} cy={-18} r={1.3} fill="#111111" />
      <circle cx={18} cy={-18} r={1.3} fill="#111111" />
      <circle cx={18} cy={18} r={1.3} fill="#111111" />
      <circle cx={-18} cy={18} r={1.3} fill="#111111" />
    </g>
  );
}

function InkPineSprig() {
  return (
    <g>
      {/* Graceful curved branch stem */}
      <path
        d="M -18 20 Q -4 4 17 -19"
        fill="none"
        stroke="#111111"
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      {/* Paired needle clusters */}
      <line x1={-11} y1={13} x2={-20} y2={4} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={-11} y1={13} x2={-1} y2={20} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={-4} y1={5} x2={-14} y2={-6} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={-4} y1={5} x2={8} y2={13} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={4} y1={-4} x2={-5} y2={-16} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={4} y1={-4} x2={16} y2={4} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={11} y1={-12} x2={4} y2={-23} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      <line x1={11} y1={-12} x2={22} y2={-5} stroke="#111111" strokeWidth={1} strokeLinecap="round" />
      {/* Outlined minimalist winter berries */}
      <circle cx={-8} cy={17} r={3} fill="#FFFFFF" stroke="#111111" strokeWidth={1.1} />
      <circle cx={-1} cy={16} r={2.6} fill="#FFFFFF" stroke="#111111" strokeWidth={1.1} />
      <circle cx={-5} cy={22} r={2.6} fill="#FFFFFF" stroke="#111111" strokeWidth={1.1} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  CLASSIC HOLIDAY MOTIFS (Forest Green, Cranberry Red & Antique Gold)       */
/* -------------------------------------------------------------------------- */

function ClassicHolly() {
  return (
    <g>
      {/* Left scalloped holly leaf */}
      <path
        d="M -2 2 Q -10 -12 -24 -10 Q -20 -1 -25 7 Q -15 8 -14 17 Q -6 10 -2 2 Z"
        fill="#1B4332"
        stroke="#143326"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <line x1={-3} y1={2} x2={-20} y2={-5} stroke="#B08938" strokeWidth={0.75} strokeLinecap="round" />
      {/* Right scalloped holly leaf */}
      <path
        d="M 2 2 Q 10 -12 24 -10 Q 20 -1 25 7 Q 15 8 14 17 Q 6 10 2 2 Z"
        fill="#1B4332"
        stroke="#143326"
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <line x1={3} y1={2} x2={20} y2={-5} stroke="#B08938" strokeWidth={0.75} strokeLinecap="round" />
      {/* Top small upright holly leaf */}
      <path
        d="M 0 -2 Q -9 -14 0 -24 Q 9 -14 0 -2 Z"
        fill="#2D6A4F"
        stroke="#1B4332"
        strokeWidth={0.8}
      />
      <line x1={0} y1={-4} x2={0} y2={-20} stroke="#B08938" strokeWidth={0.7} strokeLinecap="round" />
      {/* Cranberry berry triad */}
      <circle cx={-4.5} cy={3.5} r={4.2} fill="#9B2226" stroke="#FFFFFF" strokeWidth={0.8} />
      <circle cx={4.5} cy={3.5} r={4.2} fill="#9B2226" stroke="#FFFFFF" strokeWidth={0.8} />
      <circle cx={0} cy={-2} r={4.5} fill="#AE2012" stroke="#FFFFFF" strokeWidth={0.8} />
      {/* Subtle gold highlights */}
      <circle cx={-1.3} cy={-3.3} r={1} fill="#F4E4BA" />
      <circle cx={-5.8} cy={2.2} r={0.9} fill="#F4E4BA" />
      <circle cx={3.2} cy={2.2} r={0.9} fill="#F4E4BA" />
    </g>
  );
}

function ClassicWreath() {
  const leafAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const berryAngles = [15, 75, 135, 195, 255, 315];
  return (
    <g>
      <circle cx={0} cy={-2} r={18} fill="none" stroke="#1B4332" strokeWidth={3.5} />
      {leafAngles.map((deg) => (
        <g key={deg} transform={`translate(0, -2) rotate(${deg})`}>
          <ellipse cx={0} cy={-19} rx={3.2} ry={5.8} fill="#1B4332" />
          <ellipse cx={2.2} cy={-16.5} rx={2.2} ry={4.2} fill="#2D6A4F" />
        </g>
      ))}
      {berryAngles.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const bx = Math.cos(rad) * 18.5;
        const by = -2 + Math.sin(rad) * 18.5;
        return <circle key={deg} cx={bx} cy={by} r={2.2} fill="#9B2226" />;
      })}
      {/* Cranberry ribbon bow at bottom */}
      <polygon points="0,16 -10,11 -8,20" fill="#9B2226" />
      <polygon points="0,16 10,11 8,20" fill="#9B2226" />
      <polygon points="-2,17 -7,27 -3,25" fill="#9B2226" />
      <polygon points="2,17 7,27 3,25" fill="#9B2226" />
      <circle cx={0} cy={16} r={2.6} fill="#B08938" />
    </g>
  );
}

function ClassicOrnament() {
  return (
    <g>
      {/* Hanging loop & antique gold crown */}
      <circle cx={0} cy={-23} r={3.5} fill="none" stroke="#B08938" strokeWidth={1.3} />
      <rect x={-5} y={-20} width={10} height={5} rx={1} fill="#B08938" />
      {/* Cranberry bauble sphere */}
      <circle cx={0} cy={3} r={19} fill="#9B2226" stroke="#7A1A1D" strokeWidth={0.9} />
      {/* Gold decorative horizontal band */}
      <line x1={-18.3} y1={-1.5} x2={18.3} y2={-1.5} stroke="#E9D8A6" strokeWidth={0.9} />
      <line x1={-18.3} y1={7.5} x2={18.3} y2={7.5} stroke="#E9D8A6" strokeWidth={0.9} />
      {/* Diamond filigree inside band */}
      {[-11, 0, 11].map((dx) => (
        <polygon
          key={dx}
          points={`${dx},-0.5 ${dx + 3.2},3 ${dx},6.5 ${dx - 3.2},3`}
          fill="#E9D8A6"
        />
      ))}
      {/* Crisp highlight arc */}
      <path
        d="M -11 -7 A 13 13 0 0 1 -4 -12"
        fill="none"
        stroke="#F6E9D2"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  );
}

function ClassicRibbonBow() {
  return (
    <g>
      {/* Background forest-green pine sprigs */}
      <path d="M -22 10 Q -8 2 0 -4" fill="none" stroke="#1B4332" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M 22 10 Q 8 2 0 -4" fill="none" stroke="#1B4332" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={-14} y1={5} x2={-22} y2={-2} stroke="#1B4332" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={-14} y1={5} x2={-17} y2={15} stroke="#1B4332" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={14} y1={5} x2={22} y2={-2} stroke="#1B4332" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={14} y1={5} x2={17} y2={15} stroke="#1B4332" strokeWidth={1.2} strokeLinecap="round" />
      {/* Ribbon tails */}
      <polygon points="-3,0 -14,23 -7,20 -3,24" fill="#9B2226" />
      <polygon points="3,0 14,23 7,20 3,24" fill="#9B2226" />
      {/* Left & right bow loops */}
      <path
        d="M -2 -3 C -14 -19 -26 -8 -18 2 C -12 8 -4 2 -2 -1 Z"
        fill="#9B2226"
        stroke="#7A1A1D"
        strokeWidth={0.8}
      />
      <path
        d="M 2 -3 C 14 -19 26 -8 18 2 C 12 8 4 2 2 -1 Z"
        fill="#9B2226"
        stroke="#7A1A1D"
        strokeWidth={0.8}
      />
      {/* Gold center knot & trim */}
      <rect x={-4.5} y={-5.5} width={9} height={9} rx={2.5} fill="#B08938" stroke="#7A5D22" strokeWidth={0.7} />
      <circle cx={-12} cy={-5} r={1.6} fill="#E9D8A6" />
      <circle cx={12} cy={-5} r={1.6} fill="#E9D8A6" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  COZY GINGERBREAD MOTIFS (Warm Brown, Cream Icing & Sage Holiday Icons)    */
/* -------------------------------------------------------------------------- */

function CozyGingerbreadHouse() {
  return (
    <g>
      {/* Chimney */}
      <rect x={9} y={-22} width={6} height={11} fill="#7F4F24" stroke="#4A2C16" strokeWidth={0.8} />
      <rect x={8} y={-23} width={8} height={2.5} rx={1} fill="#FFFFFF" stroke="#B07D4F" strokeWidth={0.6} />
      {/* House base */}
      <polygon
        points="-19,-4 0,-21 19,-4 19,21 -19,21"
        fill="#8D5B2D"
        stroke="#4A2C16"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* Cream icing roof lines */}
      <polyline
        points="-22,-2 0,-22 22,-2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="-22,-2 0,-22 22,-2"
        fill="none"
        stroke="#B07D4F"
        strokeWidth={0.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arched gingerbread door */}
      <path
        d="M -6 21 L -6 9 A 6 6 0 0 1 6 9 L 6 21 Z"
        fill="#4A2C16"
        stroke="#FFFFFF"
        strokeWidth={1.3}
      />
      <circle cx={3} cy={14} r={1.1} fill="#FBF6EE" />
      {/* Round attic window */}
      <circle cx={0} cy={-7} r={4.2} fill="#FBF6EE" stroke="#FFFFFF" strokeWidth={1.2} />
      <line x1={-4} y1={-7} x2={4} y2={-7} stroke="#7F4F24" strokeWidth={0.8} />
      <line x1={0} y1={-11} x2={0} y2={-3} stroke="#7F4F24" strokeWidth={0.8} />
      {/* Gumdrop dots */}
      <circle cx={-12} cy={16} r={2} fill="#4F6D5A" />
      <circle cx={12} cy={16} r={2} fill="#A83B32" />
      <circle cx={-12} cy={4} r={1.8} fill="#FFFFFF" />
      <circle cx={12} cy={4} r={1.8} fill="#FFFFFF" />
    </g>
  );
}

function CozyCandyCane() {
  return (
    <g>
      {/* Subtle outer cane rim */}
      <path
        d="M 5 23 L 5 -9 A 10 10 0 0 0 -15 -9 L -15 -5"
        fill="none"
        stroke="#B07D4F"
        strokeWidth={9.6}
        strokeLinecap="round"
      />
      {/* Cream candy cane body */}
      <path
        d="M 5 23 L 5 -9 A 10 10 0 0 0 -15 -9 L -15 -5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={7.8}
        strokeLinecap="round"
      />
      {/* Peppermint berry stripes */}
      <path
        d="M 5 23 L 5 -9 A 10 10 0 0 0 -15 -9 L -15 -5"
        fill="none"
        stroke="#A83B32"
        strokeWidth={7.8}
        strokeDasharray="4.5 6"
        strokeLinecap="butt"
      />
      {/* Cozy sage bow tied on stem */}
      <polygon points="5,4 -5,-1 -4,9" fill="#4F6D5A" />
      <polygon points="5,4 15,-1 14,9" fill="#4F6D5A" />
      <line x1={5} y1={5} x2={-1} y2={15} stroke="#4F6D5A" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={5} y1={5} x2={11} y2={15} stroke="#4F6D5A" strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={5} cy={4} r={2.5} fill="#7F4F24" />
    </g>
  );
}

function CozyCocoaMug() {
  return (
    <g>
      {/* Rising steam wisps */}
      <path d="M -7 -14 Q -10 -20 -6 -25" fill="none" stroke="#B07D4F" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 1 -15 Q -2 -21 2 -26" fill="none" stroke="#B07D4F" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 9 -14 Q 6 -19 10 -24" fill="none" stroke="#B07D4F" strokeWidth={1.3} strokeLinecap="round" />
      {/* Mug handle */}
      <path
        d="M 13 -4 L 18 -4 A 7 7 0 0 1 18 11 L 13 11"
        fill="none"
        stroke="#7F4F24"
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Marshmallows peeking from top */}
      <rect x={-11} y={-11} width={7} height={5} rx={1.5} fill="#FFFFFF" stroke="#B07D4F" strokeWidth={0.8} />
      <rect x={-2} y={-12} width={7} height={6} rx={1.5} fill="#FFFFFF" stroke="#B07D4F" strokeWidth={0.8} />
      <rect x={6} y={-10} width={6} height={5} rx={1.5} fill="#FFFFFF" stroke="#B07D4F" strokeWidth={0.8} />
      {/* Mug body */}
      <rect
        x={-16}
        y={-7}
        width={30}
        height={27}
        rx={4}
        fill="#7F4F24"
        stroke="#4A2C16"
        strokeWidth={1}
      />
      {/* Cream sweater band across mug */}
      <rect x={-16} y={2} width={30} height={9} fill="#FBF6EE" />
      <line x1={-16} y1={2} x2={14} y2={2} stroke="#4A2C16" strokeWidth={0.7} />
      <line x1={-16} y1={11} x2={14} y2={11} stroke="#4A2C16" strokeWidth={0.7} />
      {/* Mini pine & berry motif on band */}
      <polygon points="-1,3.5 3,9.5 -5,9.5" fill="#4F6D5A" />
      <circle cx={-10} cy={6.5} r={1.6} fill="#A83B32" />
      <circle cx={8} cy={6.5} r={1.6} fill="#A83B32" />
    </g>
  );
}

function CozyStarCookie() {
  return (
    <g>
      {/* Warm baked 6-point star cookie */}
      <polygon
        points="0,-24 6,-9 21,-12 11,0 21,12 6,9 0,24 -6,9 -21,12 -11,0 -21,-12 -6,-9"
        fill="#8D5B2D"
        stroke="#4A2C16"
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Cream icing inner star outline */}
      <polygon
        points="0,-18 4.5,-6.8 15.5,-9 8.2,0 15.5,9 4.5,6.8 0,18 -4.5,6.8 -15.5,9 -8.2,0 -15.5,-9 -4.5,-6.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* Festive sprinkle center */}
      <circle cx={0} cy={0} r={4} fill="#FBF6EE" stroke="#7F4F24" strokeWidth={0.8} />
      <circle cx={0} cy={0} r={1.8} fill="#A83B32" />
      <circle cx={0} cy={-12} r={1.4} fill="#4F6D5A" />
      <circle cx={0} cy={12} r={1.4} fill="#4F6D5A" />
      <circle cx={-10.5} cy={-6} r={1.3} fill="#A83B32" />
      <circle cx={10.5} cy={6} r={1.3} fill="#A83B32" />
      <circle cx={10.5} cy={-6} r={1.3} fill="#4F6D5A" />
      <circle cx={-10.5} cy={6} r={1.3} fill="#4F6D5A" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  EVERGREEN PINE MOTIFS (Layered Spruce, Emerald & Sage Woodland Botanicals)*/
/* -------------------------------------------------------------------------- */

function EvergreenSpruceTree() {
  return (
    <g>
      {/* Crisp woodland star at apex */}
      <polygon
        points="0,-28 1.8,-23.5 6,-22 1.8,-20.5 0,-16 -1.8,-20.5 -6,-22 -1.8,-23.5"
        fill="#6B9071"
      />
      {/* Trunk */}
      <rect x={-3} y={18} width={6} height={8} rx={0.8} fill="#143628" />
      {/* Bottom tier (deep spruce) */}
      <polygon points="0,-1 21,19 -21,19" fill="#143628" />
      {/* Middle tier (rich emerald) */}
      <polygon points="0,-10 16,9 -16,9" fill="#1F513B" />
      {/* Top tier (botanical sage-emerald) */}
      <polygon points="0,-18 11,-2 -11,-2" fill="#2D6A4F" />
      {/* Subtle frost-sage diagonal bough highlights */}
      <line x1={-6} y1={-5} x2={6} y2={-5} stroke="#A3C4A8" strokeWidth={0.9} strokeLinecap="round" />
      <line x1={-10} y1={5} x2={10} y2={5} stroke="#A3C4A8" strokeWidth={0.9} strokeLinecap="round" />
      <line x1={-14} y1={14} x2={14} y2={14} stroke="#84A98C" strokeWidth={0.9} strokeLinecap="round" />
      {/* Crisp white winter berry dots */}
      <circle cx={-3} cy={-8} r={1.3} fill="#FFFFFF" />
      <circle cx={5} cy={1} r={1.4} fill="#FFFFFF" />
      <circle cx={-7} cy={10} r={1.4} fill="#FFFFFF" />
      <circle cx={8} cy={12} r={1.3} fill="#FFFFFF" />
    </g>
  );
}

function EvergreenMistletoe() {
  return (
    <g>
      {/* Hanging stem */}
      <path d="M 0 -24 L 0 -6" fill="none" stroke="#143628" strokeWidth={1.4} strokeLinecap="round" />
      {/* Left & right drooping branches */}
      <path d="M 0 -10 Q -12 -2 -18 14" fill="none" stroke="#1F513B" strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 0 -10 Q 12 -2 18 14" fill="none" stroke="#1F513B" strokeWidth={1.2} strokeLinecap="round" />
      {/* Paired botanical mistletoe leaves */}
      <ellipse cx={-12} cy={-1} rx={4.5} ry={9.5} transform="rotate(-38 -12 -1)" fill="#2D6A4F" />
      <ellipse cx={12} cy={-1} rx={4.5} ry={9.5} transform="rotate(38 12 -1)" fill="#2D6A4F" />
      <ellipse cx={-13} cy={12} rx={4.2} ry={9} transform="rotate(-18 -13 12)" fill="#6B9071" />
      <ellipse cx={13} cy={12} rx={4.2} ry={9} transform="rotate(18 13 12)" fill="#6B9071" />
      <ellipse cx={0} cy={10} rx={4} ry={9.5} fill="#1F513B" />
      {/* Pearl white mistletoe berries */}
      <circle cx={-5.5} cy={2} r={3.2} fill="#FFFFFF" stroke="#1F513B" strokeWidth={0.9} />
      <circle cx={5.5} cy={2} r={3.2} fill="#FFFFFF" stroke="#1F513B" strokeWidth={0.9} />
      <circle cx={0} cy={6.5} r={3.5} fill="#FFFFFF" stroke="#1F513B" strokeWidth={0.9} />
      {/* Crisp spruce bow at top */}
      <polygon points="0,-16 -9,-21 -8,-12" fill="#143628" />
      <polygon points="0,-16 9,-21 8,-12" fill="#143628" />
      <circle cx={0} cy={-16} r={2.2} fill="#84A98C" />
    </g>
  );
}

function EvergreenBotanicalWreath() {
  const leafAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const pearlAngles = [15, 75, 135, 195, 255, 315];
  return (
    <g>
      <circle cx={0} cy={0} r={18} fill="none" stroke="#143628" strokeWidth={1.6} />
      {leafAngles.map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <ellipse cx={0} cy={-19} rx={3} ry={6.2} fill="#1F513B" />
          <ellipse cx={3.5} cy={-17} rx={2.2} ry={4.6} transform="rotate(18 3.5 -17)" fill="#6B9071" />
        </g>
      ))}
      {pearlAngles.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const bx = Math.cos(rad) * 18;
        const by = Math.sin(rad) * 18;
        return (
          <circle
            key={deg}
            cx={bx}
            cy={by}
            r={2.4}
            fill="#FFFFFF"
            stroke="#1F513B"
            strokeWidth={0.75}
          />
        );
      })}
      {/* Delicate center star */}
      <polygon
        points="0,-6 1.5,-1.5 6,0 1.5,1.5 0,6 -1.5,1.5 -6,0 -1.5,-1.5"
        fill="#2D6A4F"
      />
    </g>
  );
}

function EvergreenPineconeSprig() {
  return (
    <g>
      {/* Fanning emerald pine needles behind pinecone */}
      <line x1={-2} y1={-8} x2={-22} y2={-18} stroke="#2D6A4F" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={-2} y1={-8} x2={-24} y2={-7} stroke="#6B9071" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={-2} y1={-8} x2={-18} y2={-24} stroke="#143628" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={2} y1={-8} x2={22} y2={-18} stroke="#2D6A4F" strokeWidth={1.3} strokeLinecap="round" />
      <line x1={2} y1={-8} x2={24} y2={-7} stroke="#6B9071" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={2} y1={-8} x2={18} y2={-24} stroke="#143628" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={0} y1={-24} x2={0} y2={-10} stroke="#143628" strokeWidth={1.5} strokeLinecap="round" />
      {/* Geometric woodland pinecone body */}
      <ellipse cx={0} cy={6} rx={12.5} ry={16.5} fill="#1F513B" stroke="#143628" strokeWidth={1} />
      {/* Scalloped botanical scale lattice */}
      <polyline
        points="-9,-1 0,5 9,-1"
        fill="none"
        stroke="#F4F8F5"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <polyline
        points="-11,6 0,13 11,6"
        fill="none"
        stroke="#F4F8F5"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <polyline
        points="-8,14 0,20 8,14"
        fill="none"
        stroke="#F4F8F5"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <line x1={-5} y1={-6} x2={5} y2={16} stroke="#84A98C" strokeWidth={0.75} />
      <line x1={5} y1={-6} x2={-5} y2={16} stroke="#84A98C" strokeWidth={0.75} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  PUBLIC MOTIF DISPATCHERS (Tags, Card Front Hero, Card Back Emblem)        */
/* -------------------------------------------------------------------------- */

export function HolidayTagMotif({
  themeId,
  motifIndex,
  cx,
  cy,
  scale = 1,
}: {
  themeId: ThemeId;
  motifIndex: number;
  cx: number;
  cy: number;
  scale?: number;
}) {
  const slot = ((motifIndex % 4) + 4) % 4;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {themeId === 'ink-saver' ? (
        slot === 0 ? (
          <InkPineTree />
        ) : slot === 1 ? (
          <InkSnowflake />
        ) : slot === 2 ? (
          <InkNordicStar />
        ) : (
          <InkPineSprig />
        )
      ) : themeId === 'classic-holiday' ? (
        slot === 0 ? (
          <ClassicHolly />
        ) : slot === 1 ? (
          <ClassicWreath />
        ) : slot === 2 ? (
          <ClassicOrnament />
        ) : (
          <ClassicRibbonBow />
        )
      ) : themeId === 'evergreen-botanical' ? (
        slot === 0 ? (
          <EvergreenSpruceTree />
        ) : slot === 1 ? (
          <EvergreenMistletoe />
        ) : slot === 2 ? (
          <EvergreenBotanicalWreath />
        ) : (
          <EvergreenPineconeSprig />
        )
      ) : slot === 0 ? (
        <CozyGingerbreadHouse />
      ) : slot === 1 ? (
        <CozyCandyCane />
      ) : slot === 2 ? (
        <CozyCocoaMug />
      ) : (
        <CozyStarCookie />
      )}
    </g>
  );
}

export function HolidayCardHero({
  themeId,
  cx,
  cy,
}: {
  themeId: ThemeId;
  cx: number;
  cy: number;
}) {
  if (themeId === 'ink-saver') {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Centerpiece Scandinavian Pine Tree */}
        <g transform="scale(1.85)">
          <InkPineTree />
        </g>
        {/* Flanking Nordic Snowflakes */}
        <g transform="translate(-86, 4) scale(0.92)">
          <InkSnowflake />
        </g>
        <g transform="translate(86, 4) scale(0.92)">
          <InkSnowflake />
        </g>
        {/* Delicate upper folk stars */}
        <g transform="translate(-48, -32) scale(0.38)">
          <InkNordicStar />
        </g>
        <g transform="translate(48, -32) scale(0.38)">
          <InkNordicStar />
        </g>
      </g>
    );
  }

  if (themeId === 'classic-holiday') {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Grand Heritage Wreath Centerpiece */}
        <g transform="scale(2.05)">
          <ClassicWreath />
        </g>
        {/* Flanking delicate gold 4-point stars & holly dots */}
        <polygon points="-76,-6 -74,-1 -69,1 -74,3 -76,8 -78,3 -83,1 -78,-1" fill="#B08938" />
        <polygon points="76,-6 78,-1 83,1 78,3 76,8 74,3 69,1 74,-1" fill="#B08938" />
        <circle cx={-96} cy={1} r={2.2} fill="#9B2226" />
        <circle cx={96} cy={1} r={2.2} fill="#9B2226" />
      </g>
    );
  }

  if (themeId === 'evergreen-botanical') {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Tall centerpiece spruce tree */}
        <g transform="scale(1.9)">
          <EvergreenSpruceTree />
        </g>
        {/* Left & right flanking smaller woodland pines */}
        <g transform="translate(-74, 14) scale(1.15)">
          <EvergreenSpruceTree />
        </g>
        <g transform="translate(74, 14) scale(1.15)">
          <EvergreenSpruceTree />
        </g>
        {/* Quiet sage snow & star flecks */}
        <circle cx={-40} cy={-30} r={2} fill="#84A98C" />
        <circle cx={40} cy={-30} r={2} fill="#84A98C" />
        <circle cx={-110} cy={-8} r={1.8} fill="#84A98C" />
        <circle cx={110} cy={-8} r={1.8} fill="#84A98C" />
        <circle cx={-56} cy={-16} r={1.5} fill="#2D6A4F" />
        <circle cx={56} cy={-16} r={1.5} fill="#2D6A4F" />
      </g>
    );
  }

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Cozy Gingerbread House Centerpiece */}
      <g transform="translate(0, 4) scale(1.9)">
        <CozyGingerbreadHouse />
      </g>
      {/* Left mini sage pine */}
      <g transform="translate(-78, 12)">
        <polygon points="0,-24 13,-4 6,-4 17,15 -17,15 -6,-4 -13,-4" fill="#4F6D5A" />
        <rect x={-3} y={15} width={6} height={11} fill="#7F4F24" />
        <circle cx={0} cy={-26} r={2.2} fill="#B07D4F" />
        <circle cx={-4} cy={4} r={1.8} fill="#FBF6EE" />
        <circle cx={5} cy={9} r={1.8} fill="#A83B32" />
      </g>
      {/* Right mini sage pine */}
      <g transform="translate(78, 12)">
        <polygon points="0,-24 13,-4 6,-4 17,15 -17,15 -6,-4 -13,-4" fill="#4F6D5A" />
        <rect x={-3} y={15} width={6} height={11} fill="#7F4F24" />
        <circle cx={0} cy={-26} r={2.2} fill="#B07D4F" />
        <circle cx={4} cy={4} r={1.8} fill="#FBF6EE" />
        <circle cx={-5} cy={9} r={1.8} fill="#A83B32" />
      </g>
      {/* Warm falling snow dots */}
      <circle cx={-48} cy={-28} r={2} fill="#C9A882" />
      <circle cx={48} cy={-30} r={2} fill="#C9A882" />
      <circle cx={-106} cy={-16} r={1.6} fill="#C9A882" />
      <circle cx={106} cy={-14} r={1.6} fill="#C9A882" />
    </g>
  );
}

export function HolidayBackEmblem({
  themeId,
  cx,
  cy,
}: {
  themeId: ThemeId;
  cx: number;
  cy: number;
}) {
  if (themeId === 'ink-saver') {
    return <HolidayTagMotif themeId="ink-saver" motifIndex={1} cx={cx} cy={cy} scale={0.72} />;
  }
  if (themeId === 'classic-holiday') {
    return <HolidayTagMotif themeId="classic-holiday" motifIndex={0} cx={cx} cy={cy} scale={0.82} />;
  }
  if (themeId === 'evergreen-botanical') {
    return (
      <HolidayTagMotif themeId="evergreen-botanical" motifIndex={1} cx={cx} cy={cy} scale={0.8} />
    );
  }
  return <HolidayTagMotif themeId="cozy-gingerbread" motifIndex={3} cx={cx} cy={cy} scale={0.78} />;
}
