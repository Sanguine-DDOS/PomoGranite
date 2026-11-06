import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Sparkles, Coffee } from 'lucide-react';
import { springSmooth } from '../../utils/motion';

interface SessionDotsProps {
  currentCycle: number;
  totalCycles: number;
  isBreak: boolean;
}

export const SessionDots: React.FC<SessionDotsProps> = ({
  currentCycle,
  totalCycles,
  isBreak,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        {Array.from({ length: totalCycles }, (_, idx) => {
          const cycleNumber = idx + 1;
          const isCompleted = cycleNumber < currentCycle;
          const isCurrent = cycleNumber === currentCycle;

          return (
            <motion.div
              key={idx}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
              transition={springSmooth}
              className={`relative flex items-center justify-center rounded-md transition-all cursor-default select-none ${isCompleted
                ? 'w-7 h-7 bg-[var(--accent)] text-white shadow-xs'
                : isCurrent
                  ? 'w-7 h-7 bg-[var(--accent-subtle)] border border-[var(--accent)] text-[var(--accent)]'
                  : 'w-7 h-7 bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] text-[var(--text-subtle)]'
                }`}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              ) : isCurrent ? (
                <Sparkles className="w-3.5 h-3.5" />
              ) : (
                <span className="text-[11px] font-medium">{cycleNumber}</span>
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        layout
        className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-normal"
      >
        {isBreak ? (
          <>
            <Coffee className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Resting & recharging</span>
          </>
        ) : (
          <span>
            Cycle {currentCycle} of {totalCycles} before long break
          </span>
        )}
      </motion.div>
    </div>
  );
};
