import React from 'react';
import {C, MOODS, Mood} from '../config/palette';
import {Curtains, WallClock} from '../props/Props';

type Outside = 'night' | 'dawn' | 'day' | 'golden';

const SKY: Record<Outside, [string, string]> = {
  night: ['#060b1c', '#1a2748'],
  dawn: ['#9db1cf', '#e3d6c8'],
  day: ['#9fd0ee', '#f6edd2'],
  golden: ['#f0a85e', '#f9dca0'],
};

/** Window anchored at (WIN.x, WIN.y). Exported so scenes can place Nusrat's reflection / hand-print exactly on the glass. */
export const WIN = {x: 1240, y: 130, w: 440, h: 540};

export const Window: React.FC<{outside: Outside; children?: React.ReactNode}> = ({outside, children}) => {
  const [a, b] = SKY[outside];
  const night = outside === 'night';
  return (
    <g transform={`translate(${WIN.x} ${WIN.y})`}>
      <rect x={-16} y={-16} width={WIN.w + 32} height={WIN.h + 32} rx={6} fill={C.woodDark} />
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <clipPath id="win-clip"><rect width={WIN.w} height={WIN.h} /></clipPath>
      </defs>
      <g clipPath="url(#win-clip)">
        <rect width={WIN.w} height={WIN.h} fill="url(#sky)" />
        {night && (
          <>
            <circle cx={340} cy={110} r={34} fill="#dfe8ff" opacity={0.9} />
            <circle cx={340} cy={110} r={70} fill="#9fb4ff" opacity={0.12} />
            {Array.from({length: 18}).map((_, i) => (
              <circle key={i} cx={(i * 97) % WIN.w} cy={(i * 53) % 220} r={1.5} fill="#fff" opacity={0.6} />
            ))}
          </>
        )}
        {/* far buildings (we are on the 5th floor: the horizon is BELOW eye line) */}
        <g fill={night ? '#0a1024' : '#8a93a8'} opacity={night ? 1 : 0.6}>
          <rect x={0} y={320} width={90} height={220} />
          <rect x={100} y={280} width={70} height={260} />
          <rect x={180} y={340} width={110} height={200} />
          <rect x={300} y={300} width={80} height={240} />
          <rect x={390} y={350} width={60} height={190} />
        </g>
        {night &&
          Array.from({length: 22}).map((_, i) => (
            <rect key={i} x={12 + ((i * 37) % 420)} y={330 + ((i * 29) % 190)} width={7} height={10} fill="#ffd27a" opacity={(i % 3) * 0.2 + 0.2} />
          ))}
        {/* dark gap below: long drop to the street (fifth floor) */}
        <rect y={470} width={WIN.w} height={70} fill={night ? '#03060f' : '#5a6275'} opacity={0.8} />
        {children}
      </g>
      {/* frame bars */}
      <rect x={WIN.w / 2 - 5} y={0} width={10} height={WIN.h} fill={C.woodDark} />
      <rect x={0} y={WIN.h * 0.5 - 5} width={WIN.w} height={10} fill={C.woodDark} />
      <rect x={-22} y={WIN.h + 14} width={WIN.w + 44} height={18} fill={C.wood} />
    </g>
  );
};

export type BedroomProps = {
  mood?: Mood;
  outside?: Outside;
  curtainSway?: number;
  curtainOpen?: number;
  clock?: {hour: number; minute: number; glow?: number; frozen?: boolean};
  showRedCorner?: boolean;
  lightShaft?: number; // 0..1 intensity of moon/sun shaft from window
  windowChildren?: React.ReactNode; // reflection/hand print on glass
  windowOverCurtain?: boolean;
};

/** BACK layer: wall, floor, window, curtains, clock, shelf, bedside, headboard + pillows. Characters go on top; then <BedFront/>. */
export const Bedroom: React.FC<BedroomProps> = ({
  mood = 'night', outside = 'night', curtainSway = 0.5, curtainOpen = 0.3, clock = {hour: 2, minute: 58},
  showRedCorner = true, lightShaft = 0.6, windowChildren,
}) => {
  const m = MOODS[mood];
  const night = mood === 'night';
  return (
    <g>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={m.wallTop} />
          <stop offset="100%" stopColor={m.wallBottom} />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={m.floor} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.35} />
        </linearGradient>
        <linearGradient id="shaft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={night ? '#9db8ff' : '#fff2c0'} stopOpacity={0.55} />
          <stop offset="100%" stopColor={night ? '#9db8ff' : '#fff2c0'} stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#wall)" />
      {/* skirting + floor */}
      <rect y={800} width={1920} height={280} fill={m.floor} />
      <rect y={800} width={1920} height={280} fill="url(#floor)" />
      <rect y={792} width={1920} height={14} fill={C.woodDark} opacity={0.7} />
      {/* floorboards */}
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M ${i * 240 - 120} 806 L ${i * 260 - 380} 1080`} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
      ))}

      <Window outside={outside}>{windowChildren}</Window>
      <Curtains x={WIN.x - 20} y={WIN.y - 24} w={WIN.w + 40} h={WIN.h + 60} sway={curtainSway} open={curtainOpen} light={night ? 0.2 : 0.7} />

      {/* light shaft onto the bed/floor */}
      <polygon points={`${WIN.x} ${WIN.y + 40} ${WIN.x + WIN.w} ${WIN.y + 40} 1100 1080 360 1080`} fill="url(#shaft)" opacity={lightShaft * (night ? 0.35 : 0.5)} />

      <WallClock x={1030} y={210} r={80} hour={clock.hour} minute={clock.minute} glow={night ? clock.glow ?? 0 : 0} frozen={clock.frozen} />

      {/* bookshelf (left). The bottom shelf keeps a sliver of red cloth between books: foreshadowing the handkerchief. */}
      <g transform="translate(90 240)">
        <rect width={300} height={560} fill={C.woodDark} />
        <rect x={10} y={10} width={280} height={540} fill={C.wood} opacity={0.9} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r} transform={`translate(14 ${20 + r * 134})`}>
            <rect y={112} width={272} height={10} fill={C.woodDark} />
            {Array.from({length: 9}).map((_, i) => {
              const h = 70 + ((i * 13 + r * 7) % 34);
              const cols = ['#5b3a4a', '#2f4a5a', '#7a5a2f', '#3f5a3a', '#6a3a3a', '#4a4a6a'];
              return <rect key={i} x={10 + i * 28} y={112 - h} width={24} height={h} fill={cols[(i + r) % cols.length]} />;
            })}
          </g>
        ))}
        {showRedCorner && (
          <g transform="translate(138 498)">
            <path d="M 0 0 L 22 -4 L 18 26 L -2 24 Z" fill={C.red} />
            <path d="M 0 0 L 22 -4" stroke={C.redDeep} strokeWidth={2} />
          </g>
        )}
      </g>

      {/* bedside table + lamp (lamp OFF at night: the room only has the window light) */}
      <g transform="translate(1180 640)">
        <rect width={120} height={170} fill={C.woodDark} />
        <rect x={6} y={6} width={108} height={70} fill={C.wood} />
        <circle cx={60} cy={41} r={5} fill="#c9a86a" />
        <rect x={20} y={-70} width={80} height={14} fill="#2a1f1c" />
        <path d="M 40 -56 L 36 -4 M 80 -56 L 84 -4" stroke="#2a1f1c" strokeWidth={4} />
      </g>

      {/* bed back: headboard + pillows */}
      <g transform="translate(400 380)">
        <rect width={780} height={360} rx={22} fill={C.woodDark} />
        <rect x={14} y={14} width={752} height={330} rx={16} fill={C.wood} />
        <rect x={40} y={40} width={700} height={140} rx={10} fill={C.woodLight} opacity={0.25} />
        <ellipse cx={200} cy={330} rx={150} ry={46} fill={night ? '#5d6a8c' : '#f3ecdf'} />
        <ellipse cx={560} cy={330} rx={150} ry={46} fill={night ? '#56638a' : '#efe6d6'} />
        <path d="M 60 320 C 200 300 330 300 340 320 M 420 320 C 560 300 690 300 700 320" stroke="#000" strokeOpacity={0.12} strokeWidth={5} fill="none" />
      </g>
    </g>
  );
};

/** FRONT layer: mattress/blanket that hides characters' lower torso. Draw AFTER the characters. */
export const BedFront: React.FC<{mood?: Mood; wrinkle?: number}> = ({mood = 'night', wrinkle = 0}) => {
  const night = mood === 'night';
  const col = night ? '#3a4770' : mood === 'golden' ? '#e8c4a0' : '#d8b98a';
  const sh = night ? '#26305a' : '#b89460';
  return (
    <g>
      <defs>
        <linearGradient id="blk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={col} />
          <stop offset="100%" stopColor={sh} />
        </linearGradient>
      </defs>
      <path d="M 330 760 C 560 724 980 724 1250 760 L 1290 1080 L 290 1080 Z" fill="url(#blk)" />
      <path d="M 330 760 C 560 724 980 724 1250 760" stroke="#fff" strokeOpacity={0.14} strokeWidth={6} fill="none" />
      {[0.2, 0.42, 0.66, 0.84].map((t, i) => (
        <path key={i} d={`M ${330 + t * 900} 740 C ${320 + t * 900 + wrinkle * 18} 880 ${340 + t * 900} 980 ${300 + t * 960} 1080`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} fill="none" />
      ))}
      <rect x={290} y={1040} width={1000} height={40} fill="#000" opacity={0.25} />
    </g>
  );
};
