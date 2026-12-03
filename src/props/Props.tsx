import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from '../config/palette';
import {BANGLA} from '../components/Typography';

/** Round wall clock. Default 2:58. `tick` makes the red second hand step each second (30 frames). */
export const WallClock: React.FC<{x?: number; y?: number; r?: number; hour?: number; minute?: number; tick?: boolean; glow?: number; frozen?: boolean}> = ({
  x = 0, y = 0, r = 90, hour = 2, minute = 58, tick = true, glow = 0, frozen = false,
}) => {
  const frame = useCurrentFrame();
  const secs = frozen ? 0 : tick ? Math.floor(frame / 30) % 60 : 0;
  const hAng = (hour % 12) * 30 + minute * 0.5;
  const mAng = minute * 6;
  const sAng = secs * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      {glow > 0 && <circle r={r * 1.9} fill="#8fb0ff" opacity={glow * 0.12} />}
      <circle r={r + 12} fill={C.woodDark} />
      <circle r={r + 6} fill={C.wood} />
      <circle r={r} fill="#efe6cf" />
      <circle r={r} fill="url(#clock-shade)" opacity={0.25} />
      <defs>
        <radialGradient id="clock-shade" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#7a6a48" />
        </radialGradient>
      </defs>
      {Array.from({length: 12}).map((_, i) => (
        <circle key={i} cx={Math.sin((i * 30 * Math.PI) / 180) * (r - 14)} cy={-Math.cos((i * 30 * Math.PI) / 180) * (r - 14)} r={i % 3 === 0 ? 4.5 : 2.6} fill="#2a2020" />
      ))}
      <g transform={`rotate(${hAng})`}><rect x={-3.5} y={-r * 0.5} width={7} height={r * 0.5 + 8} rx={3} fill="#201818" /></g>
      <g transform={`rotate(${mAng})`}><rect x={-2.6} y={-r * 0.78} width={5.2} height={r * 0.78 + 10} rx={2.5} fill="#201818" /></g>
      <g transform={`rotate(${sAng})`}>
        <rect x={-1.2} y={-r * 0.84} width={2.4} height={r * 0.84 + 14} fill={C.red} />
      </g>
      <circle r={5} fill={C.red} />
    </g>
  );
};

/** Sheer window curtain pair. `sway` 0..1 controls wind movement; `open` 0..1 pulls them apart. */
export const Curtains: React.FC<{x?: number; y?: number; w?: number; h?: number; sway?: number; open?: number; light?: number}> = ({
  x = 0, y = 0, w = 420, h = 520, sway = 0.5, open = 0.35, light = 0.5,
}) => {
  const frame = useCurrentFrame();
  const wave = (k: number, ph: number) => Math.sin(frame / 28 + ph + k) * 16 * sway + Math.sin(frame / 11 + k * 2 + ph) * 5 * sway;
  const half = w / 2;
  const gap = half * open;
  const left = (() => {
    const edge = half - gap;
    const pts = [0, 1, 2, 3, 4, 5].map((i) => ({y: (h / 5) * i, dx: wave(i, 0) * (i / 5)}));
    return `M 0 0 L ${edge} 0 ` + pts.map((p) => `L ${edge + p.dx} ${p.y}`).join(' ') + ` L 0 ${h} Z`;
  })();
  const right = (() => {
    const edge = half + gap;
    const pts = [0, 1, 2, 3, 4, 5].map((i) => ({y: (h / 5) * i, dx: wave(i, 2) * (i / 5)}));
    return `M ${w} 0 L ${edge} 0 ` + pts.map((p) => `L ${edge + p.dx} ${p.y}`).join(' ') + ` L ${w} ${h} Z`;
  })();
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id="curt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={C.curtain} stopOpacity={0.55 + light * 0.3} />
          <stop offset="50%" stopColor="#ffffff" stopOpacity={0.4 + light * 0.3} />
          <stop offset="100%" stopColor={C.curtain} stopOpacity={0.55 + light * 0.3} />
        </linearGradient>
      </defs>
      <path d={left} fill="url(#curt)" />
      <path d={right} fill="url(#curt)" />
      {/* fabric folds */}
      {[0.12, 0.24, 0.36].map((t, i) => (
        <path key={i} d={`M ${half * t} 0 L ${half * t + wave(i, 0) * 0.6} ${h}`} stroke="#fff" strokeOpacity={0.18} strokeWidth={4} />
      ))}
      {[0.64, 0.76, 0.88].map((t, i) => (
        <path key={i} d={`M ${w * t} 0 L ${w * t + wave(i, 2) * 0.6} ${h}`} stroke="#fff" strokeOpacity={0.18} strokeWidth={4} />
      ))}
      {/* hem band */}
      <path d={left.replace(/ Z$/, '')} fill="none" />
      <rect x={0} y={h - 14} width={half - gap} height={14} fill={C.curtainEdge} opacity={0.5} />
      <rect x={half + gap} y={h - 14} width={half - gap} height={14} fill={C.curtainEdge} opacity={0.5} />
      <rect x={-6} y={-8} width={w + 12} height={10} rx={5} fill={C.woodDark} />
    </g>
  );
};

/** Red handkerchief. Folded square with a hand-stitched dark knot in one corner. */
export const RedHandkerchief: React.FC<{x?: number; y?: number; scale?: number; rotate?: number; knot?: boolean; opened?: number}> = ({
  x = 0, y = 0, scale = 1, rotate = -8, knot = true, opened = 0,
}) => {
  const s = 1 + opened * 0.15;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale * s})`}>
      <defs>
        <linearGradient id="hk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.red} />
          <stop offset="100%" stopColor={C.redDeep} />
        </linearGradient>
      </defs>
      <path d="M -90 -80 L 90 -86 L 96 82 L -84 90 Z" fill="url(#hk)" />
      {/* folds */}
      <path d="M -90 -80 L 96 82" stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
      <path d="M 90 -86 L -84 90" stroke="#fff" strokeOpacity={0.08} strokeWidth={3} />
      {/* border stitching */}
      <path d="M -78 -68 L 80 -74 L 84 70 L -72 76 Z" fill="none" stroke="#e8b0a0" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="7 6" />
      {knot && (
        <g transform="translate(70 -62)">
          <circle r={15} fill="#1a0a0c" />
          <circle r={15} fill="none" stroke="#3a1a1c" strokeWidth={3} />
          <path d="M -9 -4 C -2 -12 8 -6 6 3 C 4 10 -6 10 -9 4 Z" fill="#2a1014" />
          {[-8, 0, 8].map((a) => (
            <path key={a} d={`M ${a - 3} -13 L ${a + 3} 13`} stroke="#5a2a2c" strokeWidth={1.5} opacity={0.7} />
          ))}
        </g>
      )}
    </g>
  );
};

/** Small talisman: black thread with exactly SEVEN knots, long hair wound round, little cloth pouch. */
export const Taweez: React.FC<{x?: number; y?: number; scale?: number; knots?: number; hairReveal?: number; highlight?: number}> = ({
  x = 0, y = 0, scale = 1, knots = 7, hairReveal = 1, highlight = -1,
}) => {
  const frame = useCurrentFrame();
  const kn = Array.from({length: 7}).map((_, i) => ({cx: -150 + i * 50, cy: Math.sin(i * 1.1) * 14}));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* thread */}
      <path d={`M -170 6 ${kn.map((k) => `L ${k.cx} ${k.cy}`).join(' ')} L 170 8`} stroke={C.thread} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* long hair wound along the thread */}
      <g opacity={hairReveal}>
        {[0, 1, 2].map((j) => (
          <path
            key={j}
            d={`M -180 ${-6 + j * 5} C -120 ${-34 - j * 6} -60 ${28 + j * 4} 0 ${-10 + j * 3} C 60 ${-36} 120 ${30} 190 ${j * 6 - 2}`}
            stroke="#1b1316" strokeWidth={2.2} fill="none" opacity={0.9 - j * 0.15}
          />
        ))}
        <path d="M 150 10 C 190 50 180 120 120 150" stroke="#1b1316" strokeWidth={2.2} fill="none" opacity={0.8} />
      </g>
      {/* knots */}
      {kn.map((k, i) => {
        if (i >= knots) return null;
        const hl = highlight === i ? 1 + 0.35 * Math.abs(Math.sin(frame / 6)) : 1;
        return (
          <g key={i} transform={`translate(${k.cx} ${k.cy}) scale(${hl})`}>
            <circle r={11} fill={C.thread} />
            <path d="M -8 -3 C -2 -10 7 -6 6 2 C 4 8 -5 8 -8 3" stroke="#3a3540" strokeWidth={2} fill="none" />
            {highlight === i && <circle r={20} fill="none" stroke={C.redGlow} strokeWidth={2} opacity={0.7} />}
          </g>
        );
      })}
      {/* pouch */}
      <g transform="translate(0 56)">
        <rect x={-30} y={-6} width={60} height={64} rx={14} fill="#241418" />
        <rect x={-30} y={-6} width={60} height={64} rx={14} fill="none" stroke="#5a2a2c" strokeWidth={2} />
        <path d="M -20 12 L 20 12 M -20 26 L 20 26 M -20 40 L 20 40" stroke="#7a3a3c" strokeWidth={1.8} opacity={0.6} />
        <path d="M 0 -6 L 0 -26" stroke={C.thread} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Folded paper: pseudo Arabic-Bangla scribbles + two names bound in a hand-drawn circle. `draw` 0..1 animates the circle. */
export const NameCircle: React.FC<{x?: number; y?: number; scale?: number; draw?: number; names?: number; unfold?: number}> = ({
  x = 0, y = 0, scale = 1, draw = 1, names = 2, unfold = 1,
}) => {
  const frame = useCurrentFrame();
  const R = 108;
  const circ = 2 * Math.PI * R;
  const w = interpolate(unfold, [0, 1], [150, 520]);
  const h = 400;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.paper} />
          <stop offset="100%" stopColor={C.paperShade} />
        </linearGradient>
      </defs>
      <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={6} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="url(#paper)" />
      {/* fold creases */}
      <path d={`M ${-w / 6} ${-h / 2} L ${-w / 6} ${h / 2} M ${w / 6} ${-h / 2} L ${w / 6} ${h / 2}`} stroke="#6b5530" strokeOpacity={0.25 * unfold} strokeWidth={2} />
      <path d={`M ${-w / 2} 0 L ${w / 2} 0`} stroke="#6b5530" strokeOpacity={0.2 * unfold} strokeWidth={2} />
      {unfold > 0.6 && (
        <g opacity={interpolate(unfold, [0.6, 1], [0, 1])}>
          {/* scribbles */}
          {[-170, -140, -110].map((yy, i) => (
            <path key={i} d={`M -190 ${yy} ${Array.from({length: 14}).map((_, k) => `q 12 ${k % 2 ? -14 : 14} 26 0`).join(' ')}`} stroke="#3a2a18" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.75} />
          ))}
          {/* circle */}
          <circle r={R} cy={40} fill="none" stroke={C.redDeep} strokeWidth={5} strokeDasharray={circ} strokeDashoffset={circ * (1 - draw)} transform={`rotate(-90 0 40)`} strokeLinecap="round" />
          <circle r={R - 10} cy={40} fill="none" stroke={C.redDeep} strokeWidth={1.5} opacity={0.4 * draw} strokeDasharray="4 7" />
          {/* names */}
          <text x={0} y={18} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={46} fill="#2a1a10" opacity={names >= 1 ? 1 : 0}>সাকিব</text>
          <path d="M -30 46 L 30 46" stroke={C.redDeep} strokeWidth={3} opacity={names >= 2 ? draw : 0} />
          <text x={0} y={98} textAnchor="middle" fontFamily={BANGLA} fontWeight={700} fontSize={46} fill="#2a1a10" opacity={names >= 2 ? 1 : 0}>নুসরাত</text>
          {/* binding pulse */}
          <circle r={R + 14 + Math.sin(frame / 10) * 3} cy={40} fill="none" stroke={C.redGlow} strokeWidth={2} opacity={0.25 * draw} />
        </g>
      )}
    </g>
  );
};

/** Scissors (for the cutting beat). `open` 0..1 */
export const Scissors: React.FC<{x?: number; y?: number; scale?: number; rotate?: number; open?: number}> = ({x = 0, y = 0, scale = 1, rotate = 0, open = 0.5}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <g transform={`rotate(${-open * 14})`}>
      <path d="M 0 0 L 120 -6 L 120 6 Z" fill="#c9ced6" />
      <ellipse cx={-26} cy={30} rx={22} ry={30} fill="none" stroke="#2a2a30" strokeWidth={9} transform="rotate(-20 -26 30)" />
    </g>
    <g transform={`rotate(${open * 14})`}>
      <path d="M 0 0 L 120 6 L 120 -6 Z" fill="#aeb4bd" />
      <ellipse cx={-26} cy={-30} rx={22} ry={30} fill="none" stroke="#2a2a30" strokeWidth={9} transform="rotate(20 -26 -30)" />
    </g>
    <circle r={6} fill="#555" />
  </g>
);
