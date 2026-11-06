import React from 'react';
import { motion } from 'framer-motion';
import { Target, Flame } from 'lucide-react';
import { TimerMode, StreakData } from '../../types';
import { springSmooth } from '../../utils/motion';

interface CuratedHeroProps {
  mode: TimerMode;
  onSetMode: (mode: TimerMode) => void;
  isRunning: boolean;
  onToggleTimer: () => void;
  streak: StreakData;
  activeTaskTitle: string | null;
}

export const CuratedHero: React.FC<CuratedHeroProps> = ({
  mode,
  isRunning,
  streak,
  activeTaskTitle,
}) => {
  return (
    <div className="mb-6 pb-4 border-b border-[var(--border-subtle)] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springSmooth}
        className="flex flex-col items-center"
      >
        <div className="flex items-center justify-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isRunning ? 'bg-[var(--accent)] animate-pulse' : 'bg-[var(--text-subtle)]'
            }`}
          />
          <h2 className="text-base font-semibold text-[var(--text-main)] tracking-tight">
            {isRunning
              ? mode === 'pomodoro'
                ? 'Deep Focus in Progress'
                : 'Resting & Rejuvenating'
              : 'Ready to Focus'}
          </h2>

          {streak.currentStreak > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30">
              <Flame className="w-3 h-3 text-[var(--accent)]" />
              {streak.currentStreak}d
            </span>
          )}
        </div>

        <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center justify-center gap-2">
          {activeTaskTitle ? (
            <span className="flex items-center gap-1.5 text-[var(--text-main)] font-medium">
              <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span className="truncate max-w-[320px]">{activeTaskTitle}</span>
            </span>
          ) : (
            <span>Structured intervals for calm, sustainable deep work.</span>
          )}
        </p>
      </motion.div>
    </div>
  );
};
