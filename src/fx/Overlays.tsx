import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from '../config/timing';

/** Dark edges. `strength` 0..1 */
export const Vignette: React.FC<{strength?: number; tint?: string}> = ({strength = 0.6, tint = '0,0,0'}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 48%, rgba(${tint},0) 45%, rgba(${tint},${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

/** Static film grain, re-seeded every 2 frames so it "boils" like film. */
export const FilmGrain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 12;
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width={WIDTH} height={HEIGHT}>
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Deterministic floating dust (uses remotion random, never Math.random). */
export const Dust: React.FC<{count?: number; color?: string; opacity?: number}> = ({
  count = 40,
  color = '#cfd8ff',
  opacity = 0.35,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={WIDTH} height={HEIGHT}>
        {Array.from({length: count}).map((_, i) => {
          const x0 = random(`dx${i}`) * WIDTH;
          const y0 = random(`dy${i}`) * HEIGHT;
          const sp = 0.15 + random(`ds${i}`) * 0.35;
          const r = 1 + random(`dr${i}`) * 2.2;
          const x = (x0 + Math.sin(frame / 60 + i) * 18 + frame * sp * 0.4) % WIDTH;
          const y = (y0 - frame * sp + HEIGHT * 3) % HEIGHT;
          const tw = 0.5 + 0.5 * Math.sin(frame / 25 + i * 1.7);
          return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={opacity * tw} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Colour wash for the scene mood / emotional temperature. */
export const Grade: React.FC<{color: string; opacity: number; blend?: React.CSSProperties['mixBlendMode']}> = ({
  color,
  opacity,
  blend = 'multiply',
}) => <AbsoluteFill style={{background: color, opacity, mixBlendMode: blend, pointerEvents: 'none'}} />;

/** Brief unsettling flicker of a darkness layer. Pass the frames at which it should fire. */
export const Flicker: React.FC<{at: number[]; length?: number}> = ({at, length = 4}) => {
  const frame = useCurrentFrame();
  const hit = at.find((a) => frame >= a && frame < a + length);
  if (hit === undefined) return null;
  const o = interpolate(frame - hit, [0, length / 2, length], [0, 0.7, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: '#000', opacity: o, pointerEvents: 'none'}} />;
};
