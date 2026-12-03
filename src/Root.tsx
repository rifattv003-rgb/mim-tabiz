import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, HEIGHT, SCENES, SceneKey, TOTAL_FRAMES, WIDTH} from './config/timing';
import {ScenePlaceholder} from './scenes/ScenePlaceholder';
import {Caption} from './components/Caption';
import {BackgroundsSheet, CharacterSheet, PropsSheet} from './sheets/Sheets';

/**
 * Registry: replace a placeholder with the real scene component as each one is built.
 * Scene components render with frame 0 = scene start (they sit inside a <Sequence>).
 */
const SCENE_COMPONENTS: Record<SceneKey, React.FC> = {
  s1: () => <ScenePlaceholder scene="s1" />,
  s2: () => <ScenePlaceholder scene="s2" />,
  s3: () => <ScenePlaceholder scene="s3" />,
  s4: () => <ScenePlaceholder scene="s4" />,
  s5: () => <ScenePlaceholder scene="s5" />,
  s6: () => <ScenePlaceholder scene="s6" />,
};

export const MimTabiz: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {(Object.keys(SCENES) as SceneKey[]).map((k) => {
      const S = SCENE_COMPONENTS[k];
      return (
        <Sequence key={k} from={SCENES[k].from} durationInFrames={SCENES[k].duration} name={`${k} · ${SCENES[k].title}`}>
          <S />
        </Sequence>
      );
    })}
    {/* Voiceover is the master clock. Only the voiceover: no music, no SFX until provided. */}
    <Audio src={staticFile('voiceover.mp3')} />
    <Caption />
    {/* final 1.58s fade-to-black (approved) */}
    <Sequence from={TOTAL_FRAMES - 47} durationInFrames={47}>
      <FadeToBlack length={47} />
    </Sequence>
  </AbsoluteFill>
);

const FadeToBlack: React.FC<{length: number}> = ({length}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000', opacity: Math.min(1, f / (length - 6))}} />;
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="MimTabiz" component={MimTabiz} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="PropsSheet" component={PropsSheet} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="BackgroundsSheet" component={BackgroundsSheet} durationInFrames={300} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
