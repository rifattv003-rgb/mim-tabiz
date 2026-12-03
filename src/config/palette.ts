// One palette for the whole film. Scenes pick a "mood", never raw colours.
export const C = {
  ink: '#14101a',
  skin: {mim: '#e8b48f', mimShade: '#c98f6b', sakib: '#d9a27a', sakibShade: '#b87f5b', mother: '#d8a883', motherShade: '#b3825f'},
  hair: {mim: '#17121a', sakib: '#1c1618', mother: '#2b2428', motherGrey: '#cfcac8'},
  cloth: {
    mimNight: '#27385f', mimNightShade: '#1b2745',
    mimDay: '#d29a2f', mimDayShade: '#a97620',
    mimTeal: '#2c7a7b', mimTealShade: '#1f5859',
    sakibNight: '#4a4f63', sakibNightShade: '#33374a',
    sakibDay: '#7fa3c7', sakibDayShade: '#5d82a8',
    mother: '#e9e6e1', motherShade: '#bdb8b2', motherBorder: '#6e7f8c',
  },
  red: '#a3151f', redDeep: '#6e0d14', redGlow: '#d63a3a',
  bruise: '#b5303a',
  thread: '#0b0a0c',
  paper: '#e9d9a8', paperShade: '#c9b57d',
  wood: '#4a2f22', woodDark: '#2c1b14', woodLight: '#7a5238',
  curtain: '#e9e0cc', curtainEdge: '#8b9bb0',
} as const;

export type Mood = 'night' | 'dawn' | 'day' | 'golden' | 'clinic' | 'kitchen';

// Per-mood grade: ambient tint colours used by backgrounds + overlay.
export const MOODS: Record<Mood, {wallTop: string; wallBottom: string; floor: string; ambient: string; ambientOpacity: number}> = {
  night:   {wallTop: '#101a33', wallBottom: '#1a2745', floor: '#0e1424', ambient: '#0a1230', ambientOpacity: 0.35},
  dawn:    {wallTop: '#b9c4d6', wallBottom: '#d7d6d8', floor: '#8a8f9c', ambient: '#9fb0c8', ambientOpacity: 0.12},
  day:     {wallTop: '#f4e6c8', wallBottom: '#f0d9ac', floor: '#b88a5e', ambient: '#ffe3a8', ambientOpacity: 0.08},
  golden:  {wallTop: '#f7d89a', wallBottom: '#eab36a', floor: '#a8714a', ambient: '#ffb35c', ambientOpacity: 0.16},
  clinic:  {wallTop: '#cfe0dc', wallBottom: '#b7cdc8', floor: '#8aa09b', ambient: '#9fd3c7', ambientOpacity: 0.12},
  kitchen: {wallTop: '#c9a65a', wallBottom: '#a8823d', floor: '#5b4632', ambient: '#e6b84a', ambientOpacity: 0.18},
};
