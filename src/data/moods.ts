import { moodPalette } from '../theme/tokens';

export type MoodId = 'charging' | 'happy' | 'cozy' | 'sleepy' | 'snoozing';

export type MoodDef = {
  id: MoodId;
  name: string;
  range: string;
  desc: string;
  /** width of the progress bar on the Moods screen */
  bar: number;
  /** phrase used on Home: "<pet> is <phrase>" */
  phrase: string;
  palette: (typeof moodPalette)[MoodId];
};

export const moods: MoodDef[] = [
  { id: 'charging', name: 'Super charged', range: 'Plugged in', desc: 'Sparkly, winking, full of zoomies', bar: 100, phrase: 'feeling super charged', palette: moodPalette.charging },
  { id: 'happy', name: 'Happy & bouncy', range: '80–100%', desc: 'Big smiles and happy paws', bar: 92, phrase: 'feeling happy', palette: moodPalette.happy },
  { id: 'cozy', name: 'Cozy', range: '50–79%', desc: 'Relaxed and fluffy', bar: 78, phrase: 'feeling cozy', palette: moodPalette.cozy },
  { id: 'sleepy', name: 'Sleepy', range: '20–49%', desc: 'Yawning, wants a snack soon', bar: 35, phrase: 'feeling sleepy', palette: moodPalette.sleepy },
  { id: 'snoozing', name: 'Snoozing', range: '0–19%', desc: 'Fast asleep. Please plug me in!', bar: 12, phrase: 'snoozing', palette: moodPalette.snoozing },
];

/** 80–100 happy · 50–79 cozy · 20–49 sleepy · 0–19 snoozing (charging overrides). */
export function moodForLevel(level: number, charging = false): MoodId {
  if (charging) return 'charging';
  if (level >= 80) return 'happy';
  if (level >= 50) return 'cozy';
  if (level >= 20) return 'sleepy';
  return 'snoozing';
}

export const getMood = (id: MoodId): MoodDef => moods.find((m) => m.id === id)!;
