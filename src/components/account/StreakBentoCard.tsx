import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Check, ArrowRight } from 'lucide-react';
import { StreakData } from '../../types';
import { BouncyCard } from '../common/BouncyCard';
import { BouncyButton } from '../common/BouncyButton';
import { springSmooth } from '../../utils/motion';

interface StreakBentoCardProps {
  streak: StreakData;
  onOpenAccounts: () => void;
}

export const StreakBentoCard: React.FC<StreakBentoCardProps> = ({
  streak,
  onOpenAccounts,
}) => {
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const now = new Date();
  const currentDayIndex = (now.getDay() + 6) % 7;

  return (
    <BouncyCard className="p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center">
              <Flame className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-main)] text-sm">Focus Momentum</h3>
              <p className="text-[11px] text-[var(--text-muted)] font-normal">
                Daily cadence & consistency
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--accent-subtle)] text-[var(--accent)] font-semibold text-xs border border-[var(--accent)]/30">
            <Flame className="w-3.5 h-3.5" />
            <span>{streak.currentStreak} Days</span>
          </div>
        </div>

        {/* Weekly Chain */}
        <div className="mb-3.5">
          <div className="flex justify-between items-center text-[10px] text-[var(--text-subtle)] font-medium uppercase tracking-wider mb-2">
            <span>Weekly Streak</span>
            <span className="text-[var(--text-muted)]">Today: {daysOfWeek[currentDayIndex]}</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {daysOfWeek.map((day, idx) => {
              const isToday = idx === currentDayIndex;
              const isPast = idx < currentDayIndex;
              const isCompleted =
                (isPast && streak.currentStreak > currentDayIndex - idx) ||
                (isToday && streak.todayCount > 0);

              return (
                <div
                  key={day}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-md border transition-all ${
                    isCompleted
                      ? 'bg-[var(--accent-subtle)] border-[var(--accent)]/40 text-[var(--text-main)]'
                      : isToday
                      ? 'bg-[var(--bg-card-subtle)] border-[var(--accent)]/60 text-[var(--text-main)]'
                      : 'bg-[var(--bg-card-subtle)]/40 border-[var(--border-subtle)] text-[var(--text-subtle)]'
                  }`}
                >
                  <span className="text-[9px] font-medium mb-1">{day[0]}</span>
                  <div
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? 'bg-[var(--accent)] text-white'
                        : isToday
                        ? 'bg-[var(--accent)]/30 text-[var(--accent)]'
                        : 'bg-white/10'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                    ) : (
                      <span className="w-1 h-1 rounded-full bg-current opacity-40" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Target Progress Meter */}
        <div className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
          <div className="flex justify-between items-center text-xs text-[var(--text-main)] mb-1.5">
            <span className="text-[var(--text-muted)] font-normal">Daily Target</span>
            <span className="font-medium text-[var(--accent)]">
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
        </div>
      </div>

      {/* Button to open full heatmap & records */}
      <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-subtle)]">
          <Trophy className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Record: {streak.bestStreak}d</span>
        </div>
        <BouncyButton
          size="sm"
          variant="ghost"
          onClick={onOpenAccounts}
          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 p-1"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </BouncyButton>
      </div>
    </BouncyCard>
  );
};
