import React from 'react';
import {C} from '../config/palette';

/** Yellow-lit kitchen (scene 5). Stove is OFF; the pendant lamp pool is the only warm light. */
export const Kitchen: React.FC<{lamp?: number}> = ({lamp = 1}) => (
  <g>
    <defs>
      <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7a6030" />
        <stop offset="100%" stopColor="#a8823d" />
      </linearGradient>
      <radialGradient id="k-pool" cx="50%" cy="0%" r="75%">
        <stop offset="0%" stopColor="#ffd45a" stopOpacity={0.75 * lamp} />
        <stop offset="100%" stopColor="#ffb030" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#k-wall)" />
    {/* tiles */}
    <g opacity={0.2}>
      {Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${i * 130} 300 L ${i * 130} 800`} stroke="#000" strokeWidth={2} />)}
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M 0 ${300 + i * 100} L 1920 ${300 + i * 100}`} stroke="#000" strokeWidth={2} />)}
    </g>
    <rect y={800} width={1920} height={280} fill="#3a2c20" />
    <rect y={800} width={1920} height={280} fill="#000" opacity={0.25} />
    {/* upper cabinets */}
    <g transform="translate(120 70)">
      <rect width={760} height={260} fill={C.woodDark} />
      {[0, 1, 2].map((i) => <rect key={i} x={12 + i * 248} y={12} width={236} height={236} fill={C.wood} stroke="#000" strokeOpacity={0.3} />)}
    </g>
    {/* counter + stove (OFF) */}
    <g transform="translate(120 640)">
      <rect width={1000} height={170} fill={C.woodDark} />
      <rect y={-24} width={1000} height={28} fill="#8a8a8e" />
      <g transform="translate(560 -52)">
        <rect width={300} height={30} rx={6} fill="#2a2a30" />
        <circle cx={80} cy={-4} r={30} fill="#1a1a1e" /><circle cx={220} cy={-4} r={30} fill="#1a1a1e" />
        <circle cx={80} cy={-4} r={14} fill="#333" /><circle cx={220} cy={-4} r={14} fill="#333" />
      </g>
      <g transform="translate(120 -70)">
        <path d="M 0 0 L 90 0 L 80 70 L 10 70 Z" fill="#9aa3ad" />
        <rect x={-14} y={8} width={14} height={8} fill="#9aa3ad" />
      </g>
    </g>
    {/* doorway to the dark corridor (where Mim hides to listen) */}
    <g transform="translate(1380 120)">
      <rect width={380} height={690} fill="#0a0710" />
      <rect x={-14} y={-14} width={408} height={704} fill="none" stroke={C.woodDark} strokeWidth={28} />
    </g>
    {/* pendant lamp */}
    <g transform="translate(760 0)">
      <path d="M 0 0 L 0 120" stroke="#222" strokeWidth={4} />
      <path d="M -70 190 L -26 120 L 26 120 L 70 190 Z" fill="#2c2420" />
      <ellipse cx={0} cy={190} rx={70} ry={12} fill="#ffe08a" />
    </g>
    <polygon points="700,196 820,196 1180,1080 340,1080" fill="url(#k-pool)" />
    <rect width={1920} height={1080} fill="#150c04" opacity={0.18} />
  </g>
);
