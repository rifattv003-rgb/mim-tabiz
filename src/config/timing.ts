// Approved timing plan (30 fps). Scene boundaries = first SRT line of the next scene.
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 13890;

export type SceneKey = 's1' | 's2' | 's3' | 's4' | 's5' | 's6';

export const SCENES: Record<SceneKey, {from: number; duration: number; title: string}> = {
  s1: {from: 0, duration: 1464, title: 'হুক'},
  s2: {from: 1464, duration: 2210, title: 'সুখের শুরু'},
  s3: {from: 3674, duration: 2715, title: 'গন্ধ ও রাত ২:৫৮'},
  s4: {from: 6389, duration: 2481, title: 'দাগ'},
  s5: {from: 8870, duration: 2669, title: 'নুসরাত'},
  s6: {from: 11539, duration: 2351, title: 'তাবিজ'},
};

// Sanity check (evaluated once at import): durations must add up to the total.
const sum = Object.values(SCENES).reduce((a, s) => a + s.duration, 0);
if (sum !== TOTAL_FRAMES) {
  throw new Error(`Scene durations (${sum}) != TOTAL_FRAMES (${TOTAL_FRAMES})`);
}

// Frames from seconds, for readable beat tables.
export const sec = (s: number) => Math.round(s * FPS);
