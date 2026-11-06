import { AppSettings, StreakData, Task, UserProfile, Achievement } from '../types';
import { INITIAL_ACHIEVEMENTS } from '../constants/achievements';
import { DEFAULT_CUSTOM_COLORS } from '../constants/themes';

const SETTINGS_KEY = 'pomofocus_settings_v2';
const STREAK_KEY = 'pomofocus_streak_v2';
const TASKS_KEY = 'pomofocus_tasks_v2';
const USER_KEY = 'pomofocus_user_v2';
const ACHIEVEMENTS_KEY = 'pomofocus_achievements_v2';

// Clean up legacy v1 storage if present
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.removeItem('pomofocus_streak_v1');
    localStorage.removeItem('pomofocus_tasks_v1');
    localStorage.removeItem('pomofocus_user_v1');
    localStorage.removeItem('pomofocus_achievements_v1');
    localStorage.removeItem('pomofocus_settings_v1');
  }
} catch {
  // Ignore in SSR / non-storage environments
}

export const DEFAULT_SETTINGS: AppSettings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  theme: 'default',
  customColors: DEFAULT_CUSTOM_COLORS,
  font: 'fredoka',
  motionStyle: 'fluid-orbs',
  motionIntensity: 'balanced',
  soundEnabled: true,
  soundVolume: 75,
  alarmSound: 'marimba',
  ambientSound: 'none',
  ambientVolume: 40,
  notificationsEnabled: false,
};

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDaysAgoDateString(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Clean initial state: 0 streak, no fake history
export const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  streakFreezes: 0,
  dailyGoal: 4,
  todayCount: 0,
  todayMinutes: 0,
  history: {},
};

// Clean initial profile: Level 1, 0 XP
export const DEFAULT_USER: UserProfile = {
  id: 'user_default',
  name: 'Focus Learner',
  title: 'Focus Apprentice',
  level: 1,
  xp: 0,
  avatarIcon: 'Sparkles',
  createdAt: Date.now(),
};

// Clean initial tasks: empty list, no pre-set tasks
export const DEFAULT_TASKS: Task[] = [];

// Loaders & Savers
export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    const validMotionStyles = ['fluid-orbs', 'breathing-rings', 'aurora', 'constellations', 'zen-lines', 'off'];
    const safeMotionStyle = validMotionStyles.includes(parsed.motionStyle) ? parsed.motionStyle : 'fluid-orbs';

    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      motionStyle: safeMotionStyle,
      customColors: {
        ...DEFAULT_CUSTOM_COLORS,
        ...(parsed.customColors || {}),
      },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed saving settings', e);
  }
}

export function loadStreakData(): StreakData {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return DEFAULT_STREAK;
    const parsed = JSON.parse(raw);
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();

    // Check if the saved record is from a previous day
    if (parsed.lastActiveDate !== today) {
      // It's a new day, reset todayCount and todayMinutes
      parsed.todayCount = 0;
      parsed.todayMinutes = 0;

      // Check if streak was broken
      if (parsed.lastActiveDate && parsed.lastActiveDate !== yesterday) {
        // More than 1 day skipped
        if (parsed.streakFreezes > 0) {
          parsed.streakFreezes -= 1;
        } else {
          parsed.currentStreak = 0;
        }
      }
    }

    return { ...DEFAULT_STREAK, ...parsed };
  } catch {
    return DEFAULT_STREAK;
  }
}

export function saveStreakData(data: StreakData): void {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed saving streak data', e);
  }
}

export function recordCompletedSession(minutes: number): {
  updatedStreak: StreakData;
  streakIncremented: boolean;
  goalMet: boolean;
  usedFreeze: boolean;
} {
  const current = loadStreakData();
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  let streakIncremented = false;
  let usedFreeze = false;

  // Check if this is the first session today
  if (current.lastActiveDate !== today) {
    if (current.lastActiveDate === yesterday) {
      // Consecutive day!
      current.currentStreak += 1;
      streakIncremented = true;
    } else if (current.lastActiveDate === null) {
      current.currentStreak = 1;
      streakIncremented = true;
    } else {
      // Missed more than a day
      if (current.streakFreezes > 0) {
        current.streakFreezes -= 1;
        current.currentStreak += 1;
        streakIncremented = true;
        usedFreeze = true;
      } else {
        current.currentStreak = 1;
        streakIncremented = true;
      }
    }
    current.lastActiveDate = today;
  }

  current.bestStreak = Math.max(current.bestStreak, current.currentStreak);

  // Update today's counts
  current.todayCount += 1;
  current.todayMinutes += minutes;

  // Update history map
  const existingHistory = current.history[today] || { sessions: 0, minutes: 0 };
  current.history[today] = {
    sessions: existingHistory.sessions + 1,
    minutes: existingHistory.minutes + minutes,
  };

  const goalMet = current.todayCount === current.dailyGoal;

  saveStreakData(current);
  return { updatedStreak: current, streakIncremented, goalMet, usedFreeze };
}

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return DEFAULT_TASKS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_TASKS;
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed saving tasks', e);
  }
}

export function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return DEFAULT_USER;
    return { ...DEFAULT_USER, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_USER;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed saving user profile', e);
  }
}

export function addXpToUser(amount: number): UserProfile {
  const user = loadUserProfile();
  user.xp += amount;
  user.level = Math.floor(Math.sqrt(user.xp / 40)) + 1;

  if (user.level >= 20) user.title = 'Grand Focus Titan';
  else if (user.level >= 15) user.title = 'Zen Master';
  else if (user.level >= 10) user.title = 'Productivity Alchemist';
  else if (user.level >= 6) user.title = 'Deep Work Specialist';
  else if (user.level >= 3) user.title = 'Flow Seeker';
  else user.title = 'Focus Apprentice';

  saveUserProfile(user);
  return user;
}

export function loadAchievements(): Achievement[] {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (!raw) return INITIAL_ACHIEVEMENTS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_ACHIEVEMENTS;
  }
}

export function saveAchievements(achievements: Achievement[]): void {
  try {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  } catch (e) {
    console.error('Failed saving achievements', e);
  }
}

export function checkAchievements(streak: StreakData, totalSessions: number, totalMinutes: number): Achievement[] {
  const list = loadAchievements();
  let changed = false;

  const updated = list.map((ach) => {
    if (ach.unlockedAt) return ach;

    let unlocked = false;
    if (ach.requiredStreak && streak.currentStreak >= ach.requiredStreak) {
      unlocked = true;
    }
    if (ach.requiredSessions && totalSessions >= ach.requiredSessions) {
      unlocked = true;
    }
    if (ach.requiredMinutes && totalMinutes >= ach.requiredMinutes) {
      unlocked = true;
    }

    if (unlocked) {
      changed = true;
      return { ...ach, unlockedAt: Date.now() };
    }
    return ach;
  });

  if (changed) {
    saveAchievements(updated);
  }
  return updated;
}

// Reset all user data helper
export function resetAllUserData(): {
  streak: StreakData;
  tasks: Task[];
  user: UserProfile;
  achievements: Achievement[];
} {
  saveStreakData(DEFAULT_STREAK);
  saveTasks(DEFAULT_TASKS);
  saveUserProfile(DEFAULT_USER);
  saveAchievements(INITIAL_ACHIEVEMENTS);
  return {
    streak: DEFAULT_STREAK,
    tasks: DEFAULT_TASKS,
    user: DEFAULT_USER,
    achievements: INITIAL_ACHIEVEMENTS,
  };
}
