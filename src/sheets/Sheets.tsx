import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Mim, MotherInLaw, NusratSilhouette, Sakib, HandPrint} from '../characters/cast';
import type {Emotion} from '../characters/Person';
import {BedFront, Bedroom} from '../backgrounds/Bedroom';
import {Kitchen} from '../backgrounds/Kitchen';
import {Rooftop} from '../backgrounds/Rooftop';
import {NameCircle, RedHandkerchief, Scissors, Taweez, WallClock, Curtains} from '../props/Props';
import {BANGLA} from '../components/Typography';
import {Dust, FilmGrain, Vignette} from '../fx/Overlays';

const Label: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={BANGLA} fontWeight={600} fontSize={26} fill="#fff">{t}</text>
);

/** Character sheet: identity locked, only emotion/outfit/decline change. Hold frame 30 to inspect. */
export const CharacterSheet: React.FC = () => {
  const emo: Emotion[] = ['happy', 'worried', 'fearful', 'determined', 'cry'];
  return (
    <AbsoluteFill style={{background: '#2b2838'}}>
      <svg width={1920} height={1080}>
        {/* Mim row */}
        {emo.map((e, i) => (
          <g key={e}>
            <Mim x={190 + i * 200} y={190} scale={0.42} emotion={e} outfit={i % 2 ? 'night' : 'day'} />
            <Label x={190 + i * 200} y={370} t={`মিম · ${e}`} />
          </g>
        ))}
        {/* Sakib decline 0 -> 1 */}
        {[0, 0.25, 0.5, 0.75, 1].map((d, i) => (
          <g key={d}>
            <Sakib x={190 + i * 200} y={560} scale={0.42} decline={d} emotion={d > 0.6 ? 'worried' : 'smile'} outfit="night" />
            <Label x={190 + i * 200} y={740} t={`সাকিব ${d}`} />
          </g>
        ))}
        {/* Mother + Nusrat + back views */}
        <MotherInLaw x={190} y={930} scale={0.36} emotion="worried" />
        <Label x={190} y={1060} t="শাশুড়ি" />
        <MotherInLaw x={390} y={930} scale={0.36} emotion="fearful" pallor={0} />
        <Sakib x={590} y={930} scale={0.36} facing="back" decline={1} outfit="night" />
        <Label x={590} y={1060} t="সাকিব (পিঠ)" />
        <Mim x={790} y={930} scale={0.36} facing="back" outfit="night" />
        <NusratSilhouette x={1010} y={900} scale={0.34} opacity={0.95} />
        <Label x={1010} y={1060} t="নুসরাত (সিলুয়েট)" />
        <rect x={1100} y={780} width={300} height={280} fill="#26304e" />
        <HandPrint x={1250} y={900} scale={0.9} opacity={0.8} />
        {/* stand pose */}
        <Mim x={1560} y={400} scale={0.5} pose="stand" emotion="smile" outfit="teal" arms="front" />
        <Sakib x={1760} y={400} scale={0.5} pose="stand" emotion="smile" outfit="day" />
      </svg>
      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};

export const PropsSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#3a3440'}}>
    <svg width={1920} height={1080}>
      <WallClock x={220} y={220} r={130} />
      <Label x={220} y={420} t="দেয়ালঘড়ি ২:৫৮" />
      <g transform="translate(420 40)"><Curtains w={380} h={440} sway={0.6} open={0.3} /></g>
      <rect x={420} y={40} width={380} height={440} fill="#101a33" opacity={0.0} />
      <Label x={610} y={520} t="জানালার পর্দা" />
      <RedHandkerchief x={1050} y={220} scale={1.2} />
      <Label x={1050} y={420} t="লাল রুমাল" />
      <Scissors x={1330} y={230} scale={1.4} />
      <Label x={1420} y={420} t="কাঁচি" />
      <Taweez x={400} y={780} scale={1.3} />
      <Label x={400} y={960} t="তাবিজ: ৭ গিঁট + চুল" />
      <NameCircle x={1250} y={780} scale={0.8} />
      <Label x={1250} y={990} t="বৃত্তে দুটি নাম" />
      <g transform="translate(1600 700)"><Sakib x={0} y={0} scale={0.5} decline={1} outfit="night" /></g>
      <Label x={1600} y={1000} t="ঘাড়ের দাগ" />
    </svg>
  </AbsoluteFill>
);

/** Backgrounds sheet: 60 frames per location. */
export const BackgroundsSheet: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={60}>
      <svg width={1920} height={1080}>
        <Bedroom mood="night" outside="night" />
        <Mim x={780} y={540} emotion="neutral" outfit="night" eyesClosed />
        <BedFront mood="night" />
      </svg>
      <Vignette strength={0.7} />
      <Dust />
    </Sequence>
    <Sequence from={60} durationInFrames={60}>
      <svg width={1920} height={1080}>
        <Bedroom mood="golden" outside="golden" curtainOpen={0.7} lightShaft={0.8} clock={{hour: 5, minute: 10}} />
        <Mim x={700} y={540} emotion="smile" outfit="day" />
        <Sakib x={920} y={540} emotion="smile" outfit="day" />
        <BedFront mood="golden" />
      </svg>
      <Vignette strength={0.3} />
    </Sequence>
    <Sequence from={120} durationInFrames={60}>
      <svg width={1920} height={1080}><Kitchen /><MotherInLaw x={900} y={420} emotion="worried" /></svg>
      <Vignette strength={0.55} />
    </Sequence>
    <Sequence from={180} durationInFrames={60}>
      <svg width={1920} height={1080}><Rooftop time="golden" /></svg>
    </Sequence>
    <Sequence from={240} durationInFrames={60}>
      <svg width={1920} height={1080}><Rooftop time="night" /></svg>
      <Vignette strength={0.6} />
    </Sequence>
  </AbsoluteFill>
);
