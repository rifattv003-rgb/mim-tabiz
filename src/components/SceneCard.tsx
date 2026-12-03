import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CARDS} from '../config/cards';
import type {SceneKey} from '../config/timing';
import {BANGLA} from './Typography';

/**
 * Top-left info card. Mount inside the scene's <Sequence> so `frame` is scene-relative.
 * Multi-part cards reveal their parts one at a time and keep earlier ones on screen.
 */
export const SceneCard: React.FC<{scene: SceneKey; accent?: string}> = ({scene, accent = '#d63a3a'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{position: 'absolute', left: 70, top: 60, display: 'flex', flexDirection: 'column', gap: 10}}>
      {CARDS[scene].map((card, ci) => {
        const local = frame - card.at;
        if (local < 0 || local > card.duration) return null;
        const out = interpolate(local, [card.duration - 12, card.duration], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const step = card.duration / (card.parts.length + 0.5);
        return (
          <div key={ci} style={{display: 'flex', flexDirection: 'row', gap: 12, opacity: out}}>
            {card.parts.map((p, pi) => {
              const l = local - pi * (card.parts.length > 1 ? Math.min(step * 0.6, 60) : 0);
              if (l < 0) return null;
              const sp = spring({frame: l, fps, config: {damping: 14, stiffness: 140}});
              return (
                <div
                  key={pi}
                  style={{
                    fontFamily: BANGLA,
                    fontWeight: 700,
                    fontSize: 40,
                    lineHeight: 1.5,
                    color: '#fff',
                    padding: '2px 22px 8px',
                    borderRadius: 12,
                    background: 'rgba(10,8,16,0.62)',
                    borderLeft: `6px solid ${accent}`,
                    transform: `translateY(${(1 - sp) * -24}px) scale(${0.9 + sp * 0.1})`,
                    opacity: sp,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
