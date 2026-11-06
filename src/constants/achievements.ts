import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-focus',
    title: 'First Ignition',
    description: 'Complete your first Pomodoro focus session',
    iconName: 'Zap',
    requiredSessions: 1,
  },
  {
    id: 'streak-3',
    title: 'On Fire',
    description: 'Maintain a 3-day focus streak',
    iconName: 'Flame',
    requiredStreak: 3,
  },
  {
    id: 'streak-7',
    title: 'Unstoppable Momentum',
    description: 'Achieve a 7-day focus streak',
    iconName: 'Sparkles',
    requiredStreak: 7,
  },
  {
    id: 'streak-14',
    title: 'Iron Discipline',
    description: 'Sustain a 14-day continuous focus streak',
    iconName: 'Shield',
    requiredStreak: 14,
  },
  {
    id: 'streak-30',
    title: 'Zen Grandmaster',
    description: 'Hit a legendary 30-day focus streak',
    iconName: 'Trophy',
    requiredStreak: 30,
  },
  {
    id: 'deep-work-100',
    title: 'Century Club',
    description: 'Accumulate 100 total focus minutes',
    iconName: 'Clock',
    requiredMinutes: 100,
  },
  {
    id: 'deep-work-500',
    title: 'Deep Diver',
    description: 'Accumulate 500 total focus minutes',
    iconName: 'Rocket',
    requiredMinutes: 500,
  },
  {
    id: 'daily-target-hit',
    title: 'Target Locked',
    description: 'Complete your daily focus goal in a single day',
    iconName: 'Target',
    requiredSessions: 4,
  },
];

