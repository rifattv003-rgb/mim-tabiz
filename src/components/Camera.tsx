import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {HEIGHT, WIDTH} from '../config/timing';

export type CamKey = {x: number; y: number; scale: number};

/**
 * Virtual camera over a full-canvas scene.
 * x/y are the focus point in canvas px (default centre), scale = zoom. Keyframes are relative to scene frame 0.
 * shake: handheld amplitude in px (0 = locked-off).
 */
export const Camera: React.FC<{
  keys: {at: number; cam: CamKey}[];
  shake?: number;
  children: React.ReactNode;
}> = ({keys, shake = 0, children}) => {
  const frame = useCurrentFrame();
  const at = keys.map((k) => k.at);
  const ease = {easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const x = interpolate(frame, at, keys.map((k) => k.cam.x), ease);
  const y = interpolate(frame, at, keys.map((k) => k.cam.y), ease);
  const s = interpolate(frame, at, keys.map((k) => k.cam.scale), ease);
  const sx = shake ? Math.sin(frame / 7) * shake + Math.sin(frame / 3.1) * shake * 0.4 : 0;
  const sy = shake ? Math.cos(frame / 9) * shake + Math.sin(frame / 4.3) * shake * 0.3 : 0;
  const tx = WIDTH / 2 - x * s + sx;
  const ty = HEIGHT / 2 - y * s + sy;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          transformOrigin: '0 0',
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const CENTER: CamKey = {x: WIDTH / 2, y: HEIGHT / 2, scale: 1};
