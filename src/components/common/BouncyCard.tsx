import React from 'react';
import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';
import { springBouncy, springElastic } from '../../utils/motion';

export interface BouncyCardProps extends HTMLMotionProps<'div'> {
  interactive?: boolean;
  glow?: boolean;
  children: React.ReactNode;
}

export const BouncyCard: React.FC<BouncyCardProps> = ({
  interactive = false,
  glow = false,
  className = '',
  children,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={
        interactive && !shouldReduceMotion
          ? {
              y: -2,
              scale: 1.005,
              transition: springBouncy,
            }
          : undefined
      }
      whileTap={
        interactive && !shouldReduceMotion
          ? {
              scale: 0.995,
              y: 1,
              transition: springElastic,
            }
          : undefined
      }
      className={`relative rounded-xl bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-subtle)] p-5 shadow-sm shadow-black/30 transition-all hardware-accel ${
        glow ? 'border-[var(--accent)]/30 shadow-[var(--accent-glow)]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
