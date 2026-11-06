export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export type ThemeId = 'default' | 'cosmic' | 'matcha' | 'sunset' | 'ocean' | 'cyber' | 'latte' | 'custom';

export type MotionStyle =
  | 'fluid-orbs'
  | 'breathing-rings'
  | 'aurora'
  | 'constellations'
  | 'zen-lines'
  | 'off';

export type FontStyle =
  | 'inter'
  | 'fredoka'
  | 'jakarta'
  | 'outfit'
  | 'jetbrains-mono'
  | 'dm-sans'
  | 'space-grotesk'
  | 'lora'
  | 'quicksand';

export type AlarmSoundType = 'bell' | 'marimba' | 'soft-harp' | 'zen-gong';

export type AmbientSoundType = 'none' | 'rain' | 'waves' | 'brown-noise' | 'drone';

export interface CustomThemeColors {
  bgPrimary: string;
  bgCard: string;
  accent: string;
  highlight: string;
  textMain: string;
  textMuted: string;
}

export interface Theme {
  id: ThemeId;
  name: string;
  tagline: string;
  colors: {
    bgPrimary: string;
    bgCard: string;
    accent: string;
    highlight: string;
    textMain: string;
    textMuted: string;
  };
}

export interface Task {
  id: string;
  title: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: number;
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  streakFreezes: number;
  dailyGoal: number;
  todayCount: number;
  todayMinutes: number;
  history: Record<string, { sessions: number; minutes: number }>;
}

export interface UserProfile {
  id: string;
  name: string;
  title: string;
  level: number;
  xp: number;
  avatarIcon: string;
  createdAt: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  requiredStreak?: number;
  requiredSessions?: number;
  requiredMinutes?: number;
  unlockedAt?: number | null;
}

export interface AppSettings {
  pomodoroDuration: number; // in minutes
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  theme: ThemeId;
  customColors?: CustomThemeColors;
  font: FontStyle;
  motionStyle: MotionStyle;
  motionIntensity?: 'subtle' | 'balanced' | 'vivid';
  soundEnabled: boolean;
  soundVolume: number; // 0 to 100
  alarmSound: AlarmSoundType;
  ambientSound: AmbientSoundType;
  ambientVolume: number; // 0 to 100
  notificationsEnabled: boolean;
}

