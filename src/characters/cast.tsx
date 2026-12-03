import React from 'react';
import {C} from '../config/palette';
import {Person, PersonProps, PersonSpec} from './Person';

/** Outfit variants keep identity (face/hair/skin) fixed; only clothes change by scene. */
export type MimOutfit = 'night' | 'day' | 'teal';
const MIM_CLOTH: Record<MimOutfit, {c: string; s: string; trim?: string}> = {
  night: {c: C.cloth.mimNight, s: C.cloth.mimNightShade},
  day: {c: C.cloth.mimDay, s: C.cloth.mimDayShade, trim: '#7a3f12'},
  teal: {c: C.cloth.mimTeal, s: C.cloth.mimTealShade, trim: '#e9d9a8'},
};

const mimSpec = (o: MimOutfit): PersonSpec => ({
  id: `mim-${o}`,
  skin: C.skin.mim, skinShade: C.skin.mimShade,
  hair: C.hair.mim, hairStyle: 'mim',
  cloth: MIM_CLOTH[o].c, clothShade: MIM_CLOTH[o].s, trim: MIM_CLOTH[o].trim,
  headW: 1, jaw: 0.35, shoulder: 98, eyeColor: '#4a2c20', lashes: true, blinkOffset: 0,
});

export type SakibOutfit = 'night' | 'day';
const sakibSpec = (o: SakibOutfit): PersonSpec => ({
  id: `sakib-${o}`,
  skin: C.skin.sakib, skinShade: C.skin.sakibShade,
  hair: C.hair.sakib, hairStyle: 'sakib',
  cloth: o === 'night' ? C.cloth.sakibNight : C.cloth.sakibDay,
  clothShade: o === 'night' ? C.cloth.sakibNightShade : C.cloth.sakibDayShade,
  headW: 1.06, jaw: 0.1, shoulder: 122, eyeColor: '#2b1a14', lashes: false, blinkOffset: 2.3,
});

const motherSpec: PersonSpec = {
  id: 'mother',
  skin: C.skin.mother, skinShade: C.skin.motherShade,
  hair: C.hair.mother, hairGrey: C.hair.motherGrey, hairStyle: 'mother',
  cloth: C.cloth.mother, clothShade: C.cloth.motherShade, trim: C.cloth.motherBorder,
  headW: 0.98, jaw: 0.3, shoulder: 104, eyeColor: '#3a261c', lashes: false, blinkOffset: 4.1,
};

type Rest = Omit<PersonProps, 'spec'>;

export const Mim: React.FC<Rest & {outfit?: MimOutfit}> = ({outfit = 'day', ...p}) => <Person spec={mimSpec(outfit)} {...p} />;

/** Sakib's decline is driven by ONE number (decline 0..1) so every scene stays consistent:
 *  0 = healthy (days 1-24) -> 1 = day 38+ (thin, dark eyes, marks). Marks appear from decline >= 0.2. */
export const Sakib: React.FC<Rest & {outfit?: SakibOutfit; decline?: number}> = ({outfit = 'day', decline = 0, ...p}) => (
  <Person
    spec={sakibSpec(outfit)}
    thin={decline}
    eyeBags={Math.max(0, decline * 1.1 - 0.1)}
    pallor={decline * 0.35}
    neckMarks={decline < 0.2 ? 0 : Math.min(1, (decline - 0.2) / 0.5)}
    {...p}
  />
);

export const MotherInLaw: React.FC<Rest> = (p) => <Person spec={motherSpec} {...p} />;

/**
 * Nusrat: NEVER a face. Long-hair silhouette only (approved). `opacity` lets scenes fade her in/out;
 * `reflect` renders it as a faint glass reflection (flicker via parent).
 */
export const NusratSilhouette: React.FC<{x?: number; y?: number; scale?: number; opacity?: number; reflect?: boolean; hairSway?: number}> = ({
  x = 0, y = 0, scale = 1, opacity = 0.8, reflect = false, hairSway = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity} style={reflect ? {filter: 'blur(2px)'} : undefined}>
    <defs>
      <linearGradient id="nus-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#05040a" />
        <stop offset="100%" stopColor="#0d0a16" stopOpacity={0.2} />
      </linearGradient>
    </defs>
    {/* long hair falling over shoulders and face (no face drawn) */}
    <path
      d={`M -70 -150 C -96 -60 -90 120 ${-70 + hairSway} 330 C -40 340 -10 330 0 322 C 10 330 40 340 ${70 + hairSway} 330 C 90 120 96 -60 70 -150 C 40 -230 -40 -230 -70 -150 Z`}
      fill="url(#nus-g)"
    />
    <path d="M -34 -120 C -48 0 -46 140 -34 300 M 8 -128 C 2 0 4 150 10 310 M 40 -110 C 52 0 50 140 40 300" stroke="#1c1830" strokeWidth={4} fill="none" opacity={0.6} />
    {/* shoulders hint */}
    <path d="M -130 220 C -100 150 -50 140 0 140 C 50 140 100 150 130 220 L 130 340 L -130 340 Z" fill="#07060c" opacity={0.85} />
  </g>
);

/** Hand print on glass / fingers – used for Nusrat's presence. */
export const HandPrint: React.FC<{x?: number; y?: number; scale?: number; opacity?: number; rotate?: number}> = ({x = 0, y = 0, scale = 1, opacity = 0.5, rotate = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={30} rx={34} ry={42} fill="#cfe0ff" opacity={0.35} />
    {[-30, -14, 2, 18, 34].map((fx, i) => (
      <rect key={i} x={fx - 6} y={-60 - (i === 2 ? 14 : i === 0 || i === 4 ? -8 : 0)} width={12} height={68} rx={6} fill="#cfe0ff" opacity={0.3} />
    ))}
  </g>
);
