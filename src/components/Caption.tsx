import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {SUBTITLES} from '../data/subtitles';
import {BANGLA} from './Typography';

/**
 * SRT-synced caption (absolute frames: mount at composition level, outside any <Sequence>).
 * Each cue is one short line (project rule: 4-6 words). Fades up over 5 frames, holds until its end + 4.
 */
export const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = SUBTITLES.find((c) => frame >= c.start && frame < c.end + 4);
  if (!cue) return null;
  const inA = interpolate(frame, [cue.start, cue.start + 5], [0, 1], {extrapolateRight: 'clamp'});
  const up = interpolate(frame, [cue.start, cue.start + 5], [10, 0], {extrapolateRight: 'clamp'});
  const outA = interpolate(frame, [cue.end, cue.end + 4], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 70, pointerEvents: 'none'}}>
      <div
        style={{
          fontFamily: BANGLA,
          fontWeight: 600,
          fontSize: 54,
          lineHeight: 1.5,
          color: '#fff',
          padding: '6px 28px 10px',
          borderRadius: 14,
          background: 'rgba(8,8,14,0.55)',
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          opacity: inA * outA,
          transform: `translateY(${up}px)`,
          maxWidth: 1500,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
