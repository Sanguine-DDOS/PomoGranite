import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Plus,
  Minus,
  Sparkles,
  Coffee,
  Brain,
  Target,
} from 'lucide-react';
import { TimerMode, Task } from '../../types';
import { BouncyButton } from '../common/BouncyButton';
import { BouncyCard } from '../common/BouncyCard';
import { SessionDots } from './SessionDots';
import { springBouncy, springSmooth } from '../../utils/motion';

interface TimerDisplayProps {
  mode: TimerMode;
  timeLeft: number;
  totalDuration: number;
  isRunning: boolean;
  currentCycle: number;
  totalCycles: number;
  activeTask: Task | null;
  onSetMode: (mode: TimerMode) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSkipTimer: () => void;
  onAdjustTime: (seconds: number) => void;
  showModeSwitcher?: boolean;
  compact?: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  mode,
  timeLeft,
  totalDuration,
  isRunning,
  currentCycle,
  totalCycles,
  activeTask,
  onSetMode,
  onToggleTimer,
  onResetTimer,
  onSkipTimer,
  onAdjustTime,
  showModeSwitcher = true,
  compact = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Format MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(seconds).padStart(2, '0');

  // Progress percentage (0 to 1)
  const progress = Math.max(0, Math.min(1, 1 - timeLeft / totalDuration));

  // Circular SVG dimensions
  const size = compact ? 260 : 310;
  const strokeWidth = compact ? 8 : 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const timerInner = (
    <>
      {/* Mode Switcher Tabs */}
      {showModeSwitcher && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, ...springSmooth }}
          className="relative flex items-center p-1 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm mb-5"
        >
          {[
            { id: 'pomodoro' as TimerMode, label: 'Pomodoro', icon: <Brain className="w-3.5 h-3.5" /> },
            { id: 'shortBreak' as TimerMode, label: 'Short Break', icon: <Coffee className="w-3.5 h-3.5" /> },
            { id: 'longBreak' as TimerMode, label: 'Long Break', icon: <Sparkles className="w-3.5 h-3.5" /> },
          ].map((tab) => {
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSetMode(tab.id)}
                className={`relative z-10 flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer select-none ${
                  isActive ? 'text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeModeIndicator"
                    className="absolute inset-0 bg-[var(--accent)] rounded-full -z-10 opacity-20"
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  />
                )}
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}

      {/* Active Task Floating Pill if selected */}
      <AnimatePresence>
        {activeTask && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={springBouncy}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card-subtle)] border border-[var(--accent)]/40 text-[var(--text-main)] text-xs font-medium mb-4 shadow-sm"
          >
            <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="text-[var(--text-muted)]">Focus:</span>
            <span className="font-semibold max-w-[200px] truncate">{activeTask.title}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Timer Ring Container */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, ...springSmooth }}
        className="relative flex items-center justify-center my-2 select-none"
      >
        <svg
          viewBox={`0 0 ${size} ${size}`}
          style={{ width: size, height: size }}
          className="transform -rotate-90 select-none"
          data-testid="timer-circle-svg"
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--bg-card-subtle)"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="opacity-60"
          />

          {/* Active Animated Progress Stroke */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--accent)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{
              transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>

        {/* Central Display: Countdown Digits & Mode Name */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none pointer-events-none">
          <div
            className={`${
              compact ? 'text-5xl sm:text-6xl' : 'text-6xl sm:text-7xl'
            } font-light text-[var(--text-main)] tracking-tight tabular-nums`}
          >
            {formattedMinutes}:{formattedSeconds}
          </div>

          <motion.span
            key={mode}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium"
          >
            {mode === 'pomodoro'
              ? 'Focus Session'
              : mode === 'shortBreak'
              ? 'Short Break'
              : 'Long Break'}
          </motion.span>
        </div>
      </motion.div>

      {/* Quick +/- 5min bump buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex items-center gap-3 my-2"
      >
        <BouncyButton
          variant="ghost"
          size="sm"
          onClick={() => onAdjustTime(-60)}
          title="Subtract 1 minute"
          className="text-[var(--text-subtle)] hover:text-[var(--text-main)]"
        >
          <Minus className="w-3.5 h-3.5" />
          <span className="text-xs">1m</span>
        </BouncyButton>

        <BouncyButton
          variant="ghost"
          size="sm"
          onClick={() => onAdjustTime(300)}
          title="Add 5 minutes"
          className="text-[var(--text-subtle)] hover:text-[var(--text-main)]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="text-xs">5m</span>
        </BouncyButton>
      </motion.div>

      {/* Primary Action Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, ...springBouncy }}
        className="flex items-center gap-3 my-2"
      >
        {/* Reset Button */}
        <BouncyButton
          variant="secondary"
          size="icon"
          onClick={onResetTimer}
          title="Reset Timer (R)"
          className="w-10 h-10 rounded-lg"
        >
          <RotateCcw className="w-4 h-4" />
        </BouncyButton>

        {/* Main Start / Pause Button */}
        <BouncyButton
          variant="primary"
          size="lg"
          onClick={onToggleTimer}
          className="min-w-[140px] py-2.5 rounded-lg text-sm font-semibold tracking-wide"
        >
          <AnimatePresence mode="wait">
            {isRunning ? (
              <motion.div
                key="pause"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-2"
              >
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Focus</span>
              </motion.div>
            )}
          </AnimatePresence>
        </BouncyButton>

        {/* Skip Button */}
        <BouncyButton
          variant="secondary"
          size="icon"
          onClick={onSkipTimer}
          title="Skip Session (S)"
          className="w-10 h-10 rounded-lg"
        >
          <SkipForward className="w-4 h-4" />
        </BouncyButton>
      </motion.div>

      {/* Cycle Dots Progress */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, ...springSmooth }}
        className="mt-3"
      >
        <SessionDots
          currentCycle={currentCycle}
          totalCycles={totalCycles}
          isBreak={mode !== 'pomodoro'}
        />
      </motion.div>
    </>
  );

  if (compact) {
    return (
      <BouncyCard className="w-full flex flex-col items-center py-6 px-4">
        {timerInner}
      </BouncyCard>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex flex-col items-center w-full max-w-xl mx-auto px-4"
    >
      {timerInner}
    </motion.div>
  );
};
