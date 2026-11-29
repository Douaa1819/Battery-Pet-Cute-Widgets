/** The five distinct looks of the VoltPuff battery indicator. */
export type BatteryStateId = 'charging' | 'full' | 'normal' | 'low' | 'critical';

export type BatteryStateDef = {
  id: BatteryStateId;
  label: string;
  /** battery fill gradient (left → right) */
  fill: readonly [string, string];
  /** outline / percent text */
  ink: string;
  /** soft glow behind the indicator */
  glow: string;
  face: 'happy' | 'joy' | 'calm' | 'worried' | 'sleepy';
};

export const batteryStates: Record<BatteryStateId, BatteryStateDef> = {
  charging: { id: 'charging', label: 'Charging', fill: ['#8CF0B4', '#2FD070'], ink: '#12A150', glow: '#2FD070', face: 'happy' },
  full: { id: 'full', label: 'Fully charged', fill: ['#4ADE80', '#12A150'], ink: '#0E8A43', glow: '#8CF0B4', face: 'joy' },
  normal: { id: 'normal', label: 'Normal', fill: ['#8CF0B4', '#2FD070'], ink: '#2A1660', glow: '#B6F5CF', face: 'calm' },
  low: { id: 'low', label: 'Low', fill: ['#FFD27A', '#FFB020'], ink: '#9A5B00', glow: '#FFE2A6', face: 'worried' },
  critical: { id: 'critical', label: 'Critical', fill: ['#FF8FA3', '#FF4D6A'], ink: '#B3123A', glow: '#FFB3C0', face: 'sleepy' },
};

export const LOW_AT = 20;
export const CRITICAL_AT = 10;

export function batteryStateFor(level: number, charging: boolean, full = false): BatteryStateId {
  if (charging && (full || level >= 100)) return 'full';
  if (charging) return 'charging';
  if (level <= CRITICAL_AT) return 'critical';
  if (level <= LOW_AT) return 'low';
  return 'normal';
}
