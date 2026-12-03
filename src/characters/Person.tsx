import React from 'react';
import {useCurrentFrame} from 'remotion';

export type Emotion =
  | 'neutral' | 'happy' | 'smile' | 'laugh' | 'confused' | 'worried'
  | 'fearful' | 'sad' | 'cry' | 'determined' | 'thoughtful' | 'blank';

type Face = {browInner: number; browOuter: number; browTilt: number; eyeOpen: number; mouth: 'flat' | 'smile' | 'open' | 'frown' | 'wobble' | 'o'; blush: number; headTilt: number; tear: boolean};

// brow values: negative = raised (px up). browTilt: + = inner ends raised (worried), - = inner ends lowered (angry/determined)
export const FACES: Record<Emotion, Face> = {
  neutral:    {browInner: 0,   browOuter: 0,   browTilt: 0,   eyeOpen: 1,    mouth: 'flat',   blush: 0.2, headTilt: 0,  tear: false},
  happy:      {browInner: -2,  browOuter: -4,  browTilt: 0,   eyeOpen: 0.9,  mouth: 'smile',  blush: 0.5, headTilt: 2,  tear: false},
  smile:      {browInner: -1,  browOuter: -2,  browTilt: 0,   eyeOpen: 0.95, mouth: 'smile',  blush: 0.35, headTilt: 1, tear: false},
  laugh:      {browInner: -4,  browOuter: -6,  browTilt: 0,   eyeOpen: 0.55, mouth: 'open',   blush: 0.6, headTilt: 3,  tear: false},
  confused:   {browInner: -6,  browOuter: 2,   browTilt: 4,   eyeOpen: 1,    mouth: 'wobble', blush: 0.1, headTilt: -4, tear: false},
  worried:    {browInner: -9,  browOuter: 3,   browTilt: 8,   eyeOpen: 1.05, mouth: 'frown',  blush: 0.05, headTilt: -2, tear: false},
  fearful:    {browInner: -12, browOuter: -5,  browTilt: 9,   eyeOpen: 1.25, mouth: 'o',      blush: 0,   headTilt: 0,  tear: false},
  sad:        {browInner: -8,  browOuter: 4,   browTilt: 8,   eyeOpen: 0.8,  mouth: 'frown',  blush: 0.1, headTilt: -5, tear: false},
  cry:        {browInner: -10, browOuter: 5,   browTilt: 10,  eyeOpen: 0.55, mouth: 'wobble', blush: 0.5, headTilt: -6, tear: true},
  determined: {browInner: 3,   browOuter: -2,  browTilt: -6,  eyeOpen: 0.95, mouth: 'flat',   blush: 0,   headTilt: 0,  tear: false},
  thoughtful: {browInner: -3,  browOuter: 0,   browTilt: 2,   eyeOpen: 0.85, mouth: 'flat',   blush: 0.1, headTilt: -3, tear: false},
  blank:      {browInner: 0,   browOuter: 2,   browTilt: 0,   eyeOpen: 0.7,  mouth: 'flat',   blush: 0,   headTilt: 0,  tear: false},
};

export type HairStyle = 'mim' | 'sakib' | 'mother';

export type PersonSpec = {
  id: string;
  skin: string; skinShade: string;
  hair: string; hairGrey?: string; hairStyle: HairStyle;
  cloth: string; clothShade: string; trim?: string;
  headW: number;     // face width multiplier
  jaw: number;       // chin pointedness 0..1 (1 = pointed)
  shoulder: number;  // half shoulder width
  eyeColor: string;
  lashes: boolean;
  blinkOffset: number;
};

export type PersonProps = {
  spec: PersonSpec;
  emotion?: Emotion;
  /** 'bust' = upper body only (origin: neck base). 'stand' = full body, feet at y = +540 */
  pose?: 'bust' | 'stand';
  arms?: 'down' | 'front' | 'hug';
  gaze?: {x: number; y: number};   // -1..1
  speaking?: boolean;
  eyesClosed?: boolean;
  facing?: 'front' | 'left' | 'right' | 'back'; // 'back' draws hair/back of head and shoulders only
  thin?: number;      // 0..1  weight loss
  eyeBags?: number;   // 0..1
  neckMarks?: number; // 0..1 (3 red marks on the character's left neck)
  pallor?: number;    // 0..1 whiter face
  x?: number; y?: number; scale?: number; flip?: boolean;
  headTurn?: number;  // -1..1, small look-over-shoulder offset
  tremble?: number;   // px amplitude
  children?: React.ReactNode; // overlay in head-local space
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const NeckMarks: React.FC<{intensity: number}> = ({intensity}) => {
  if (intensity <= 0) return null;
  // Three parallel finger marks (local space: neck base at 0,0; character-left neck side is +x on screen when front)
  const o = Math.min(1, intensity);
  return (
    <g opacity={0.25 + 0.75 * o}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${-32 + i * 10} ${-52 + i * 4}) rotate(${-14})`}>
          <rect x={0} y={0} width={7} height={34} rx={3.5} fill="#a3151f" opacity={0.85} />
          <rect x={1.5} y={4} width={3} height={22} rx={1.5} fill="#d63a3a" opacity={0.55} />
        </g>
      ))}
    </g>
  );
};

const Hair: React.FC<{spec: PersonSpec; layer: 'back' | 'front'; back?: boolean}> = ({spec, layer, back}) => {
  const {hair, hairStyle, hairGrey} = spec;
  const hl = '#ffffff';
  if (hairStyle === 'mim') {
    if (layer === 'back')
      return (
        <g>
          <path d="M -86 -120 C -110 -40 -112 90 -96 190 C -70 205 -30 200 0 190 C 30 200 70 205 96 190 C 112 90 110 -40 86 -120 C 60 -200 -60 -200 -86 -120 Z" fill={hair} />
          <path d="M -60 -90 C -70 0 -72 90 -60 170" stroke={hl} strokeOpacity={0.08} strokeWidth={5} fill="none" />
        </g>
      );
    if (back)
      return <path d="M -80 -118 C -90 -20 -86 60 -70 150 C -30 168 30 168 70 150 C 86 60 90 -20 80 -118 C 55 -190 -55 -190 -80 -118 Z" fill={hair} />;
    return (
      <g>
        {/* side-parted fringe */}
        <path d="M -76 -52 C -82 -120 -48 -166 6 -166 C 58 -166 84 -120 76 -52 C 62 -90 40 -120 6 -128 C -20 -100 -52 -80 -76 -52 Z" fill={hair} />
        <path d="M -52 -128 C -30 -146 10 -152 44 -140" stroke={hl} strokeOpacity={0.22} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (hairStyle === 'sakib') {
    if (layer === 'back') return null;
    if (back) return <path d="M -72 -100 C -78 -30 -62 20 -50 40 L 50 40 C 62 20 78 -30 72 -100 C 50 -176 -50 -176 -72 -100 Z" fill={hair} />;
    return (
      <g>
        <path d="M -72 -34 C -80 -118 -46 -160 0 -160 C 46 -160 80 -118 72 -34 C 62 -78 40 -100 0 -104 C -40 -100 -62 -78 -72 -34 Z" fill={hair} />
        <path d="M -40 -140 C -16 -152 22 -152 44 -138" stroke={hl} strokeOpacity={0.2} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  // mother: grey-streaked hair pulled into a low bun
  if (layer === 'back')
    return (
      <g>
        <circle cx={0} cy={-8} r={34} fill={hair} />
        <path d="M -22 -20 C -10 -34 10 -34 22 -20" stroke={hairGrey} strokeWidth={4} fill="none" opacity={0.8} />
      </g>
    );
  if (back) return <path d="M -74 -96 C -80 -20 -60 20 -44 36 L 44 36 C 60 20 80 -20 74 -96 C 50 -172 -50 -172 -74 -96 Z" fill={hair} />;
  return (
    <g>
      <path d="M -76 -40 C -84 -120 -50 -160 0 -160 C 50 -160 84 -120 76 -40 C 66 -86 40 -112 0 -116 C -40 -112 -66 -86 -76 -40 Z" fill={hair} />
      <path d="M -70 -62 C -52 -100 -20 -122 6 -124" stroke={hairGrey} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.9} />
      <path d="M 70 -62 C 52 -100 24 -122 6 -124" stroke={hairGrey} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
    </g>
  );
};

export const Person: React.FC<PersonProps> = ({
  spec, emotion = 'neutral', pose = 'bust', arms = 'down', gaze = {x: 0, y: 0}, speaking = false, eyesClosed = false,
  facing = 'front', thin = 0, eyeBags = 0, neckMarks = 0, pallor = 0, x = 0, y = 0, scale = 1, flip = false,
  headTurn = 0, tremble = 0, children,
}) => {
  const frame = useCurrentFrame();
  const f = FACES[emotion];
  const back = facing === 'back';

  // ---- idle: breathing, sway, blink ----
  const breath = Math.sin(frame / 22 + spec.blinkOffset) * 2.2;
  const sway = Math.sin(frame / 61 + spec.blinkOffset) * 1.6;
  const trem = tremble ? Math.sin(frame * 1.9) * tremble : 0;
  const blinkT = (frame + spec.blinkOffset * 20) % 118;
  const blink = blinkT < 6 ? Math.abs(blinkT - 3) / 3 : 1; // 1 -> 0 -> 1 over 6 frames
  const open = eyesClosed ? 0.05 : Math.max(0.05, f.eyeOpen * blink);

  // ---- mouth ----
  const talk = speaking ? 0.5 + 0.5 * Math.sin(frame * 0.9) * Math.sin(frame * 0.37 + 1) : 0;
  const mouthOpen = speaking ? Math.max(0.1, talk) : 0;

  // ---- geometry ----
  const hw = spec.headW * lerp(1, 0.9, thin);
  const jaw = lerp(34, 12, spec.jaw);
  const sh = spec.shoulder * lerp(1, 0.86, thin);
  const lookX = gaze.x * 5 + headTurn * 14;
  const lookY = gaze.y * 3;
  const face = `M 0 -88 C ${50 * hw} -88 ${70 * hw} -55 ${70 * hw} -10 C ${70 * hw} ${jaw + 10} ${42 * hw} 82 0 90 C ${-42 * hw} 82 ${-70 * hw} ${jaw + 10} ${-70 * hw} -10 C ${-70 * hw} -55 ${-50 * hw} -88 0 -88 Z`;
  const gid = `g-${spec.id}`;
  const pale = pallor;
  const skinTop = pale ? mix(spec.skin, '#efe6e0', pale) : spec.skin;
  const skinSh = pale ? mix(spec.skinShade, '#b9aeb0', pale) : spec.skinShade;

  const torsoBottom = pose === 'stand' ? 280 : 330;
  const clothId = `c-${spec.id}`;

  return (
    <g transform={`translate(${x} ${y + breath * 0.4}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <radialGradient id={gid} cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor={skinTop} />
          <stop offset="100%" stopColor={skinSh} />
        </radialGradient>
        <linearGradient id={clothId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={spec.cloth} />
          <stop offset="100%" stopColor={spec.clothShade} />
        </linearGradient>
      </defs>

      {/* ground shadow for standing figure */}
      {pose === 'stand' && <ellipse cx={0} cy={548} rx={120} ry={16} fill="#000" opacity={0.22} />}

      {/* hair behind */}
      <g transform={`translate(${sway} ${-135 + breath * 0.3})`}>
        <Hair spec={spec} layer="back" back={back} />
      </g>

      {/* legs */}
      {pose === 'stand' && (
        <g>
          <path d="M -52 250 L -58 520 L -20 520 L -4 250 Z" fill={spec.clothShade} />
          <path d="M 4 250 L 20 520 L 58 520 L 52 250 Z" fill={spec.clothShade} />
          <ellipse cx={-40} cy={530} rx={34} ry={14} fill="#2a2024" />
          <ellipse cx={40} cy={530} rx={34} ry={14} fill="#2a2024" />
        </g>
      )}

      {/* torso */}
      <g transform={`translate(0 ${breath * 0.5})`}>
        <path
          d={`M ${-sh} 24 C ${-sh} -4 ${-sh * 0.55} -12 -26 -14 L 26 -14 C ${sh * 0.55} -12 ${sh} -4 ${sh} 24 L ${sh * 0.92} ${torsoBottom} L ${-sh * 0.92} ${torsoBottom} Z`}
          fill={`url(#${clothId})`}
        />
        {/* fold / shadow lines */}
        <path d={`M ${-sh * 0.5} 80 C ${-sh * 0.3} 140 ${-sh * 0.35} 200 ${-sh * 0.4} 270`} stroke="#000" strokeOpacity={0.12} strokeWidth={5} fill="none" />
        <path d={`M ${sh * 0.45} 70 C ${sh * 0.3} 130 ${sh * 0.3} 200 ${sh * 0.36} 270`} stroke="#fff" strokeOpacity={0.08} strokeWidth={5} fill="none" />
        {spec.trim && <path d={`M ${-sh} 24 C ${-sh} -4 ${-sh * 0.55} -12 -26 -14`} stroke={spec.trim} strokeWidth={6} fill="none" opacity={0.9} />}
        {/* neckline */}
        {!back && <path d="M -34 -12 C -24 22 24 22 34 -12 C 20 -2 -20 -2 -34 -12 Z" fill={skinTop} />}
      </g>

      {/* arms */}
      {!back && (
        <g transform={`translate(0 ${breath * 0.5})`}>
          {arms === 'down' && (
            <>
              <path d={`M ${-sh + 6} 18 C ${-sh - 22} 90 ${-sh - 22} 190 ${-sh - 10} 270 L ${-sh + 30} 270 C ${-sh + 36} 190 ${-sh + 40} 90 ${-sh + 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
              <path d={`M ${sh - 6} 18 C ${sh + 22} 90 ${sh + 22} 190 ${sh + 10} 270 L ${sh - 30} 270 C ${sh - 36} 190 ${sh - 40} 90 ${sh - 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
              <circle cx={-sh + 10} cy={286} r={19} fill={`url(#${gid})`} />
              <circle cx={sh - 10} cy={286} r={19} fill={`url(#${gid})`} />
            </>
          )}
          {arms === 'front' && (
            <>
              <path d={`M ${-sh + 6} 18 C ${-sh - 16} 100 ${-sh + 10} 190 ${-30} 236 L -6 214 C ${-sh + 40} 160 ${-sh + 40} 90 ${-sh + 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
              <path d={`M ${sh - 6} 18 C ${sh + 16} 100 ${sh - 10} 190 ${30} 236 L 6 214 C ${sh - 40} 160 ${sh - 40} 90 ${sh - 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
              <ellipse cx={0} cy={232} rx={34} ry={20} fill={`url(#${gid})`} />
              <path d="M -16 228 L 16 228 M -10 238 L 10 238" stroke={skinSh} strokeWidth={2} opacity={0.6} />
            </>
          )}
          {arms === 'hug' && (
            <>
              <path d={`M ${-sh + 6} 18 C ${-sh - 14} 90 ${-sh + 20} 170 ${sh * 0.5} 190 L ${sh * 0.5} 160 C ${-sh + 50} 140 ${-sh + 40} 80 ${-sh + 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
              <path d={`M ${sh - 6} 18 C ${sh + 14} 90 ${sh - 20} 170 ${-sh * 0.5} 190 L ${-sh * 0.5} 160 C ${sh - 50} 140 ${sh - 40} 80 ${sh - 34} 30 Z`} fill={spec.cloth} stroke={spec.clothShade} strokeWidth={2} />
            </>
          )}
        </g>
      )}

      {/* neck */}
      <g transform={`translate(0 ${breath * 0.4})`}>
        <path d="M -26 -60 L 26 -60 L 30 6 C 14 22 -14 22 -30 6 Z" fill={`url(#${gid})`} />
        <path d="M -30 6 C -14 22 14 22 30 6 L 30 -6 C 14 8 -14 8 -30 -6 Z" fill="#000" opacity={0.10} />
        {!back && <NeckMarks intensity={neckMarks} />}
      </g>

      {/* head */}
      <g transform={`translate(${sway + trem} ${-135 + breath * 0.3}) rotate(${back ? 0 : f.headTilt + headTurn * 2} 0 100)`}>
        {back ? (
          <>
            <ellipse cx={0} cy={0} rx={68 * hw} ry={86} fill={spec.hair} />
            <Hair spec={spec} layer="front" back />
          </>
        ) : (
          <>
            {/* ears */}
            <ellipse cx={-70 * hw} cy={0} rx={10} ry={17} fill={`url(#${gid})`} />
            <ellipse cx={70 * hw} cy={0} rx={10} ry={17} fill={`url(#${gid})`} />
            {/* face */}
            <path d={face} fill={`url(#${gid})`} stroke={spec.skinShade} strokeWidth={1.5} strokeOpacity={0.5} />
            {/* soft jaw shadow + cheek blush */}
            <path d={`M ${-60 * hw} 30 C ${-40 * hw} 80 ${40 * hw} 80 ${60 * hw} 30 C ${40 * hw} 70 ${-40 * hw} 70 ${-60 * hw} 30 Z`} fill="#000" opacity={0.07} />
            <ellipse cx={-40 * hw + lookX * 0.3} cy={26} rx={16} ry={9} fill="#e0736f" opacity={f.blush * 0.5} />
            <ellipse cx={40 * hw + lookX * 0.3} cy={26} rx={16} ry={9} fill="#e0736f" opacity={f.blush * 0.5} />

            <g transform={`translate(${lookX * 0.6} 0)`}>
              {/* eye bags */}
              {eyeBags > 0 && (
                <>
                  <path d="M -42 6 C -32 18 -18 18 -10 6" stroke="#3a2840" strokeWidth={6} opacity={eyeBags * 0.5} fill="none" strokeLinecap="round" />
                  <path d="M 10 6 C 18 18 32 18 42 6" stroke="#3a2840" strokeWidth={6} opacity={eyeBags * 0.5} fill="none" strokeLinecap="round" />
                </>
              )}
              {/* eyes */}
              {[-1, 1].map((s) => (
                <g key={s} transform={`translate(${s * 27 * hw} -8)`}>
                  <ellipse cx={0} cy={0} rx={15} ry={12 * open} fill="#fbf7f2" />
                  <clipPath id={`eye-${spec.id}-${s}`}>
                    <ellipse cx={0} cy={0} rx={15} ry={12 * open} />
                  </clipPath>
                  <g clipPath={`url(#eye-${spec.id}-${s})`}>
                    <circle cx={lookX * 0.8} cy={lookY} r={9} fill={spec.eyeColor} />
                    <circle cx={lookX * 0.8} cy={lookY} r={4.6} fill="#0b0810" />
                    <circle cx={lookX * 0.8 - 3} cy={lookY - 3.5} r={2.6} fill="#fff" opacity={0.95} />
                  </g>
                  {/* upper lid / lashes */}
                  <path d={`M -16 ${-1 * open} C -8 ${-14 * open - 2} 8 ${-14 * open - 2} 16 ${-1 * open}`} stroke="#120d14" strokeWidth={spec.lashes ? 3.6 : 2.6} fill="none" strokeLinecap="round" />
                  {spec.lashes && <path d={`M ${s > 0 ? 15 : -15} -2 l ${s * 5} -5`} stroke="#120d14" strokeWidth={2.6} strokeLinecap="round" />}
                </g>
              ))}
              {/* brows */}
              {[-1, 1].map((s) => {
                const inner = -36 + f.browInner;
                const outer = -36 + f.browOuter;
                const tilt = f.browTilt;
                return (
                  <path
                    key={s}
                    d={`M ${s * 10 * hw} ${inner - tilt * 0.4} Q ${s * 28 * hw} ${(inner + outer) / 2 - 8} ${s * 46 * hw} ${outer + tilt * 0.3}`}
                    stroke={spec.hair}
                    strokeWidth={spec.hairStyle === 'sakib' ? 7 : 5}
                    strokeLinecap="round"
                    fill="none"
                  />
                );
              })}
              {/* nose */}
              <path d="M -3 16 C -8 26 -6 30 0 30 C 6 30 8 26 3 16" stroke={spec.skinShade} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.8} />
              {/* mouth */}
              <Mouth kind={speaking ? 'open' : f.mouth} open={mouthOpen} />
              {f.tear && (
                <>
                  <path d={`M -30 4 C -34 22 -32 40 -30 ${52 + (frame % 40) / 2}`} stroke="#9fd0ff" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
                  <path d={`M 30 4 C 34 22 32 40 30 ${52 + ((frame + 17) % 40) / 2}`} stroke="#9fd0ff" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
                </>
              )}
            </g>
            <Hair spec={spec} layer="front" />
            {children}
          </>
        )}
      </g>
    </g>
  );
};

const Mouth: React.FC<{kind: Face['mouth']; open: number}> = ({kind, open}) => {
  const y = 52;
  const lip = '#b0524c';
  switch (kind) {
    case 'smile':
      return <path d={`M -20 ${y - 2} C -8 ${y + 14} 8 ${y + 14} 20 ${y - 2}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;
    case 'frown':
      return <path d={`M -16 ${y + 6} C -6 ${y - 4} 6 ${y - 4} 16 ${y + 6}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;
    case 'wobble':
      return <path d={`M -16 ${y + 3} Q -8 ${y - 3} 0 ${y + 3} T 16 ${y + 3}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;
    case 'o':
      return <ellipse cx={0} cy={y + 4} rx={8} ry={11} fill="#4a1c20" stroke={lip} strokeWidth={3} />;
    case 'open': {
      const h = 4 + open * 14;
      return (
        <g>
          <path d={`M -15 ${y} Q 0 ${y + h * 2} 15 ${y} Q 0 ${y - 3} -15 ${y} Z`} fill="#4a1c20" stroke={lip} strokeWidth={3} strokeLinejoin="round" />
          {open > 0.45 && <path d={`M -9 ${y + h * 1.4} Q 0 ${y + h * 1.8} 9 ${y + h * 1.4}`} stroke="#c9605a" strokeWidth={3} fill="none" />}
        </g>
      );
    }
    default:
      return <path d={`M -14 ${y} L 14 ${y}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;
  }
};

// quick hex mix
function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(a);
  const [r2, g2, b2] = p(b);
  const h = (v: number) => Math.round(v).toString(16).padStart(2, '0');
  return `#${h(lerp(r1, r2, t))}${h(lerp(g1, g2, t))}${h(lerp(b1, b2, t))}`;
}
