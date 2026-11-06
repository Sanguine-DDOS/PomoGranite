import React from 'react';
import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';
import { soundEngine } from '../../utils/sound';
import { springBouncy, springElastic } from '../../utils/motion';
import { cn } from '../../utils/cn';

export interface BouncyButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  soundFeedback?: boolean;
  bouncyScale?: number;
  glow?: boolean;
  children: React.ReactNode;
}

export const BouncyButton: React.FC<BouncyButtonProps> = ({
  variant = 'primary',
  size = 'md',
  soundFeedback = false,
  bouncyScale = 0.96,
  glow = false,
  className = '',
  onClick,
  children,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (soundFeedback) {
      soundEngine.playBouncyClick();
    }
    if (onClick) {
      onClick(e);
    }
  };

  let variantStyles = '';
  switch (variant) {
    case 'primary':
      variantStyles =
        'bg-[var(--accent)] text-white font-semibold shadow-md hover:bg-[var(--highlight-hover)]';
      break;
    case 'secondary':
      variantStyles =
        'bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/40 hover:text-[var(--text-main)]';
      break;
    case 'accent':
      variantStyles =
        'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 hover:bg-[var(--accent)]/20';
      break;
    case 'outline':
      variantStyles =
        'bg-transparent text-[var(--text-main)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/40';
      break;
    case 'ghost':
      variantStyles =
        'bg-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.05]';
      break;
    case 'danger':
      variantStyles =
        'bg-transparent text-rose-400 border border-rose-500/30 hover:bg-rose-500/10';
      break;
  }

  let sizeStyles = '';
  switch (size) {
    case 'sm':
      sizeStyles = 'px-3 py-1.5 text-xs rounded-lg gap-1.5';
      break;
    case 'md':
      sizeStyles = 'px-4 py-2 text-sm rounded-lg gap-2 font-medium';
      break;
    case 'lg':
      sizeStyles = 'px-6 py-2.5 text-sm rounded-lg gap-2 font-medium';
      break;
    case 'xl':
      sizeStyles = 'px-8 py-3.5 text-base rounded-full gap-3 font-semibold tracking-wide';
      break;
    case 'icon':
      sizeStyles = 'p-2 rounded-lg aspect-square';
      break;
  }

  const glowClass = glow ? 'ring-2 ring-[var(--accent)]/30 shadow-lg shadow-[var(--accent)]/20' : '';

  return (
    <motion.button
      whileHover={
        shouldReduceMotion
          ? { opacity: 0.9 }
          : {
              scale: 1.03,
              y: -1,
              transition: springBouncy,
            }
      }
      whileTap={
        shouldReduceMotion
          ? { opacity: 0.8 }
          : {
              scale: bouncyScale,
              y: 1,
              transition: springElastic,
            }
      }
      onClick={handleClick}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center transition-colors cursor-pointer select-none hardware-accel',
        variantStyles,
        sizeStyles,
        glowClass,
        className
      )}
      {...props}
    >
      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};
