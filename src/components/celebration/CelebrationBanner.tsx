import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CelebrationBannerProps {
  type: 'pomodoro-complete' | 'streak-boost' | 'daily-goal-met' | null;
  message?: string;
  onDismiss: () => void;
}

export const CelebrationBanner: React.FC<CelebrationBannerProps> = ({
  type,
  message,
  onDismiss,
}) => {
  useEffect(() => {
    if (!type) return;

    const count = type === 'daily-goal-met' ? 80 : 40;
    const colors = ['#6EAB8E', '#5B8DB8', '#FFFFFF', '#A8D5C0'];

    confetti({
      particleCount: count,
      spread: 60,
      origin: { y: 0.6 },
      colors,
      shapes: ['circle'],
      scalar: 1.0,
      disableForReducedMotion: true,
    });

    const timer = setTimeout(() => {
      onDismiss();
    }, 5000);

    return () => clearTimeout(timer);
  }, [type]);

  if (!type) return null;

  let title = 'Great Work!';
  let icon = <Sparkles className="w-5 h-5 text-[var(--accent)]" />;
  let defaultMsg = 'You completed a focus session. Time to refresh!';

  if (type === 'streak-boost') {
    title = 'Focus Streak Extended!';
    icon = <Flame className="w-5 h-5 text-[var(--accent)]" />;
    defaultMsg = 'Your dedication is building solid momentum.';
  } else if (type === 'daily-goal-met') {
    title = 'Daily Goal Met!';
    icon = <Trophy className="w-5 h-5 text-[var(--accent)]" />;
    defaultMsg = 'You conquered all your planned focus sessions for today!';
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.95 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 500, damping: 25 },
        }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        onClick={onDismiss}
        className="fixed top-16 left-1/2 -translate-x-1/2 z-50 cursor-pointer"
      >
        <div className="flex items-center gap-3.5 px-5 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--accent)]/40 shadow-xl text-[var(--text-main)]">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
            {icon}
          </div>
          <div>
            <h4 className="font-semibold text-xs text-[var(--text-main)] flex items-center gap-1.5">
              {title}
            </h4>
            <p className="text-[11px] text-[var(--text-muted)]">{message || defaultMsg}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
