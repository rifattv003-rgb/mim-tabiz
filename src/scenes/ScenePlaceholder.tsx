import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SCENES, SceneKey} from '../config/timing';
import {SceneCard} from '../components/SceneCard';
import {BANGLA} from '../components/Typography';

/** Stand-in until each real scene component is built (next steps). Proves timing + cards + captions. */
export const ScenePlaceholder: React.FC<{scene: SceneKey}> = ({scene}) => (
  <AbsoluteFill style={{background: '#14101a', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{fontFamily: BANGLA, fontSize: 120, color: '#3a3448', fontWeight: 700}}>{SCENES[scene].title}</div>
    <SceneCard scene={scene} />
  </AbsoluteFill>
);
