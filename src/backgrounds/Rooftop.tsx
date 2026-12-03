import React from 'react';
import {C} from '../config/palette';

/** Rooftop of the Mirpur building. `time`: 'golden' (walk) | 'night' (Nusrat's fall – shown only as shadow in scene 5). */
export const Rooftop: React.FC<{time?: 'golden' | 'night'}> = ({time = 'golden'}) => {
  const night = time === 'night';
  return (
    <g>
      <defs>
        <linearGradient id="r-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? '#060a1a' : '#f0a05a'} />
          <stop offset="100%" stopColor={night ? '#1c2748' : '#fbe3a8'} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#r-sky)" />
      {night && Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 420} r={1.6} fill="#fff" opacity={0.6} />)}
      {!night && <circle cx={1500} cy={380} r={120} fill="#fff3c0" opacity={0.7} />}
      {/* skyline */}
      <g fill={night ? '#0a1024' : '#b97a58'} opacity={night ? 1 : 0.7}>
        {Array.from({length: 14}).map((_, i) => (
          <rect key={i} x={i * 150 - 20} y={520 - ((i * 53) % 150)} width={120} height={600} />
        ))}
      </g>
      {night && Array.from({length: 60}).map((_, i) => <rect key={i} x={(i * 71) % 1900} y={420 + ((i * 37) % 300)} width={8} height={12} fill="#ffd27a" opacity={0.5} />)}
      {/* roof floor + parapet */}
      <rect y={820} width={1920} height={260} fill={night ? '#171c30' : '#8a6a58'} />
      <rect y={760} width={1920} height={70} fill={night ? '#252b44' : '#b58a70'} />
      <rect y={752} width={1920} height={12} fill={night ? '#3a4262' : '#d8aa8c'} />
      {/* water tank */}
      <g transform="translate(1380 420)">
        <rect x={20} y={240} width={20} height={110} fill="#444" /><rect x={200} y={240} width={20} height={110} fill="#444" />
        <ellipse cx={120} cy={90} rx={140} ry={30} fill="#3a4a5a" />
        <rect x={-20} y={90} width={280} height={150} fill="#34424f" />
        <ellipse cx={120} cy={240} rx={140} ry={30} fill="#2a3640" />
        <ellipse cx={120} cy={90} rx={140} ry={30} fill="#4a5c6e" />
      </g>
      {/* clothesline */}
      <path d="M 100 520 Q 400 580 700 520" stroke={C.woodDark} strokeWidth={4} fill="none" />
      <path d="M 260 556 L 250 640 L 310 644 L 316 560 Z" fill="#e9e6e1" opacity={0.9} />
    </g>
  );
};
