import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Flame,
  Trophy,
  ShieldCheck,
  Calendar,
  Sparkles,
  Zap,
  Clock,
  Target,
  Rocket,
  Shield,
  User,
  Edit2,
  Check,
  X,
  TrendingUp,
  BarChart3,
  Award,
} from 'lucide-react';
import { StreakData, UserProfile, Achievement } from '../../types';
import { BouncyButton } from '../common/BouncyButton';
import { BouncyCard } from '../common/BouncyCard';
import { getTodayDateString, getDaysAgoDateString } from '../../utils/storage';
import {
  modalScaleVariant,
  backdropVariant,
  springBouncy,
  springSmooth,
} from '../../utils/motion';

interface AccountsModalProps {
  isOpen: boolean;
  onClose: () => void;
  streak: StreakData;
  user: UserProfile;
  achievements: Achievement[];
  onUpdateUser: (updated: UserProfile) => void;
}

export const AccountsModal: React.FC<AccountsModalProps> = ({
  isOpen,
  onClose,
  streak,
  user,
  achievements,
  onUpdateUser,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [activeTab, setActiveTab] = useState<'streak' | 'stats' | 'achievements'>('streak');
  const shouldReduceMotion = useReducedMotion();

  // Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const todayStr = getTodayDateString();

  const handleSaveName = () => {
    if (nameInput.trim()) {
      onUpdateUser({ ...user, name: nameInput.trim() });
    }
    setIsEditingName(false);
  };

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const now = new Date();
  const currentDayIndex = (now.getDay() + 6) % 7;

  // Generate 28-day history grid for heatmap
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const daysAgo = 27 - i;
    const dateStr = getDaysAgoDateString(daysAgo);
    const dayData = streak.history[dateStr] || { sessions: 0, minutes: 0 };
    return {
      date: dateStr,
      sessions: dayData.sessions,
      minutes: dayData.minutes,
      isToday: dateStr === todayStr,
    };
  });

  const totalSessions = Object.values(streak.history).reduce((acc, cur) => acc + cur.sessions, 0);
  const totalMinutes = Object.values(streak.history).reduce((acc, cur) => acc + cur.minutes, 0);
  const unlockedCount = achievements.filter((a) => a.unlockedAt).length;

  const renderAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-4 h-4 text-[var(--accent)]" />;
      case 'Flame':
        return <Flame className="w-4 h-4 text-[var(--accent)]" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[var(--accent)]" />;
      case 'Shield':
        return <Shield className="w-4 h-4 text-[var(--accent)]" />;
      case 'Trophy':
        return <Trophy className="w-4 h-4 text-[var(--accent)]" />;
      case 'Clock':
        return <Clock className="w-4 h-4 text-[var(--accent)]" />;
      case 'Rocket':
        return <Rocket className="w-4 h-4 text-[var(--accent)]" />;
      case 'Target':
        return <Target className="w-4 h-4 text-[var(--accent)]" />;
      default:
        return <Award className="w-4 h-4 text-[var(--accent)]" />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          variants={backdropVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          variants={modalScaleVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl p-6 sm:p-7 z-10 max-h-[90vh] overflow-y-auto text-[var(--text-main)] hardware-accel"
        >
          {/* Close button */}
          <BouncyButton
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-5 right-5 text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <X className="w-5 h-5" />
          </BouncyButton>

          {/* User Profile Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 pb-5 border-b border-[var(--border-subtle)]">
            {/* Avatar */}
            <div className="relative">
              <div className="w-14 h-14 rounded-xl bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center shadow-xs">
                <User className="w-7 h-7 text-[var(--accent)]" />
              </div>
              {/* Level Badge */}
              <div className="absolute -bottom-1.5 -right-1.5 bg-[var(--bg-card-subtle)] text-[var(--accent)] border border-[var(--border-subtle)] text-[10px] font-semibold px-1.5 py-0.2 rounded-full shadow-xs">
                Lv.{user.level}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="bg-[var(--bg-card-subtle)] border border-[var(--accent)] text-[var(--text-main)] px-2.5 py-1 rounded-md text-base font-medium outline-none"
                      autoFocus
                    />
                    <BouncyButton size="sm" variant="primary" onClick={handleSaveName} className="p-1.5">
                      <Check className="w-3.5 h-3.5" />
                    </BouncyButton>
                  </div>
                ) : (
                  <>
                    <h2 className="text-lg font-semibold tracking-tight text-[var(--text-main)]">
                      {user.name}
                    </h2>
                    <BouncyButton
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsEditingName(true)}
                      className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </BouncyButton>
                  </>
                )}
              </div>

              <p className="text-xs text-[var(--text-muted)] font-normal mt-0.5">{user.title}</p>

              {/* XP Progress */}
              <div className="mt-2.5 max-w-xs sm:max-w-sm">
                <div className="flex justify-between text-[11px] text-[var(--text-subtle)] mb-1">
                  <span>Level Progress</span>
                  <span>{user.xp % 100} / 100 XP</span>
                </div>
                <div className="w-full bg-[var(--bg-card-subtle)] h-1.5 rounded-full overflow-hidden border border-[var(--border-subtle)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, user.xp % 100)}%` }}
                    transition={springSmooth}
                    className="h-full bg-[var(--accent)] rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1.5 my-4 p-1 bg-[var(--bg-card-subtle)] rounded-lg border border-[var(--border-subtle)]">
            <button
              onClick={() => setActiveTab('streak')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'streak'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              Focus Streak
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'stats'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Heatmap & Stats
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'achievements'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Achievements ({unlockedCount})
            </button>
          </div>

          {/* Tab Content */}
          <div className="relative">
            {activeTab === 'streak' && (
              <motion.div
                key="tab-streak"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Hero Streak Card */}
                <div className="rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] p-5">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center">
                        <Flame className="w-7 h-7 text-[var(--accent)]" />
                      </div>

                      <div>
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--accent-subtle)] text-[var(--accent)] text-[11px] font-medium mb-1">
                          Active Focus Streak
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl font-semibold text-[var(--text-main)] tracking-tight">
                            {streak.currentStreak}
                          </span>
                          <span className="text-sm font-medium text-[var(--text-muted)]">
                            {streak.currentStreak === 1 ? 'Day' : 'Days'}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">
                          {streak.todayCount > 0
                            ? 'Daily momentum preserved. Keep going!'
                            : 'Log 1 focus session today to maintain your cadence.'}
                        </p>
                      </div>
                    </div>

                    {/* Best Streak & Shields */}
                    <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                      <div className="flex-1 sm:flex-none flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        <Trophy className="w-4 h-4 text-[var(--accent)]" />
                        <div>
                          <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                            Best Record
                          </div>
                          <div className="text-xs font-semibold text-[var(--text-main)]">
                            {streak.bestStreak} Days
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 sm:flex-none flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                        <div>
                          <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                            Freezes
                          </div>
                          <div className="text-xs font-semibold text-[var(--accent)]">
                            {streak.streakFreezes} Available
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weekly Focus Chain (7-day chain) */}
                <BouncyCard className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[var(--accent)]" />
                      <h3 className="font-medium text-[var(--text-main)] text-sm">Weekly Cadence</h3>
                    </div>
                    <span className="text-xs text-[var(--text-muted)] font-normal">Mon - Sun</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {daysOfWeek.map((day, idx) => {
                      const isToday = idx === currentDayIndex;
                      const isPast = idx < currentDayIndex;
                      const isCompleted =
                        (isPast && streak.currentStreak > currentDayIndex - idx) ||
                        (isToday && streak.todayCount > 0);

                      return (
                        <div
                          key={day}
                          className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                            isCompleted
                              ? 'bg-[var(--accent-subtle)] border-[var(--accent)]/40 text-[var(--text-main)]'
                              : isToday
                              ? 'bg-[var(--bg-card-subtle)] border-[var(--accent)]/60 text-[var(--text-main)]'
                              : 'bg-[var(--bg-card-subtle)]/40 border-[var(--border-subtle)] text-[var(--text-subtle)]'
                          }`}
                        >
                          <span className="text-[10px] font-medium mb-1">{day}</span>
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center ${
                              isCompleted
                                ? 'bg-[var(--accent)] text-white'
                                : isToday
                                ? 'bg-[var(--accent)]/30 text-[var(--accent)]'
                                : 'bg-white/10 text-[var(--text-subtle)]'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            ) : isToday ? (
                              <Flame className="w-3 h-3" />
                            ) : (
                              <span className="w-1 h-1 rounded-full bg-current opacity-40" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </BouncyCard>

                {/* Daily Target Progress */}
                <BouncyCard className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-[var(--accent)]" />
                      <h3 className="font-medium text-[var(--text-main)] text-sm">Daily Goal</h3>
                    </div>
                    <span className="text-xs font-medium text-[var(--accent)]">
                      {streak.todayCount} / {streak.dailyGoal} Sessions
                    </span>
                  </div>

                  <div className="w-full bg-[var(--bg-primary)] h-1.5 rounded-full overflow-hidden border border-[var(--border-subtle)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(100, (streak.todayCount / streak.dailyGoal) * 100)}%`,
                      }}
                      transition={springSmooth}
                      className="h-full bg-[var(--accent)] rounded-full"
                    />
                  </div>

                  <div className="flex justify-between items-center mt-2.5 text-[11px] text-[var(--text-muted)]">
                    <span>
                      Logged today:{' '}
                      <strong className="text-[var(--text-main)]">{streak.todayMinutes} mins</strong>
                    </span>
                    <span>
                      {streak.todayCount >= streak.dailyGoal
                        ? 'Goal reached!'
                        : `${streak.dailyGoal - streak.todayCount} more to complete daily goal`}
                    </span>
                  </div>
                </BouncyCard>
              </motion.div>
            )}

            {activeTab === 'stats' && (
              <motion.div
                key="tab-stats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Metric Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-center">
                    <Clock className="w-4 h-4 text-[var(--accent)] mx-auto mb-1" />
                    <div className="text-xl font-semibold text-[var(--text-main)]">{totalMinutes}</div>
                    <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                      Total Minutes
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-center">
                    <Zap className="w-4 h-4 text-[var(--accent)] mx-auto mb-1" />
                    <div className="text-xl font-semibold text-[var(--text-main)]">{totalSessions}</div>
                    <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                      Sessions
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-center">
                    <Flame className="w-4 h-4 text-[var(--accent)] mx-auto mb-1" />
                    <div className="text-xl font-semibold text-[var(--text-main)]">
                      {streak.bestStreak}
                    </div>
                    <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                      Best Streak
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-center">
                    <TrendingUp className="w-4 h-4 text-[var(--accent)] mx-auto mb-1" />
                    <div className="text-xl font-semibold text-[var(--text-main)]">
                      {Math.round(totalMinutes / Math.max(1, totalSessions))}m
                    </div>
                    <div className="text-[10px] text-[var(--text-subtle)] uppercase font-medium">
                      Avg Session
                    </div>
                  </div>
                </div>

                {/* 28-Day Activity Heatmap */}
                <BouncyCard className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[var(--accent)]" />
                      <h3 className="font-medium text-[var(--text-main)] text-sm">28-Day Heatmap</h3>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-subtle)]">
                      <span>Less</span>
                      <span className="w-2.5 h-2.5 rounded bg-[var(--bg-card-subtle)]" />
                      <span className="w-2.5 h-2.5 rounded bg-[var(--accent)]/30" />
                      <span className="w-2.5 h-2.5 rounded bg-[var(--accent)]/60" />
                      <span className="w-2.5 h-2.5 rounded bg-[var(--accent)]" />
                      <span>More</span>
                    </div>
                  </div>

                  {/* Heatmap Grid */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {heatmapDays.map((item, i) => {
                      let cellColor = 'bg-[var(--bg-card-subtle)]/70 border-[var(--border-subtle)]';
                      if (item.minutes >= 100) {
                        cellColor = 'bg-[var(--accent)] text-white border-[var(--accent)]';
                      } else if (item.minutes >= 50) {
                        cellColor = 'bg-[var(--accent)]/60 text-white border-[var(--accent)]/70';
                      } else if (item.minutes > 0) {
                        cellColor = 'bg-[var(--accent)]/30 text-[var(--text-main)] border-[var(--accent)]/40';
                      }

                      return (
                        <div
                          key={item.date + i}
                          className={`aspect-square rounded-md border flex flex-col items-center justify-center p-0.5 text-center cursor-pointer transition-all ${cellColor} ${
                            item.isToday ? 'ring-1 ring-[var(--accent)]' : ''
                          }`}
                          title={`${item.date}: ${item.sessions} sessions (${item.minutes} mins)`}
                        >
                          <span className="text-[9px] font-medium opacity-80">
                            {item.date.split('-')[2]}
                          </span>
                          {item.minutes > 0 && (
                            <span className="text-[8px] font-semibold">{item.minutes}m</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-[var(--text-subtle)] text-center mt-2.5 font-normal">
                    Daily density across the last 4 weeks.
                  </p>
                </BouncyCard>
              </motion.div>
            )}

            {activeTab === 'achievements' && (
              <motion.div
                key="tab-achievements"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>Milestone Badges</span>
                  <span>
                    {unlockedCount} of {achievements.length} Unlocked
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {achievements.map((ach) => {
                    const isUnlocked = !!ach.unlockedAt;
                    return (
                      <div
                        key={ach.id}
                        className={`p-3 rounded-lg border flex items-start gap-3 transition-all ${
                          isUnlocked
                            ? 'bg-[var(--bg-card-subtle)] border-[var(--accent)]/40 shadow-xs'
                            : 'bg-[var(--bg-card-subtle)]/30 border-[var(--border-subtle)] opacity-50'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isUnlocked
                              ? 'bg-[var(--accent-subtle)] border border-[var(--accent)]/30'
                              : 'bg-white/5 border border-white/10'
                          }`}
                        >
                          {renderAchievementIcon(ach.iconName)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-[var(--text-main)] text-xs truncate">{ach.title}</h4>
                            {isUnlocked && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-[var(--accent-subtle)] text-[var(--accent)] font-medium">
                                Unlocked
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[var(--text-muted)] mt-0.5 font-normal">
                            {ach.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Close */}
          <div className="mt-5 pt-3.5 border-t border-[var(--border-subtle)] flex justify-end">
            <BouncyButton variant="secondary" size="md" onClick={onClose} className="text-xs py-1.5 px-4">
              Close
            </BouncyButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
