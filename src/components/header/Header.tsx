import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Flame,
  Settings,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  User,
} from 'lucide-react';
import { StreakData, UserProfile, AppSettings } from '../../types';
import { BouncyButton } from '../common/BouncyButton';
import { AmbientSoundPlayer } from '../ambient/AmbientSoundPlayer';
import { springBouncy } from '../../utils/motion';

interface HeaderProps {
  streak: StreakData;
  user: UserProfile;
  settings: AppSettings;
  onOpenAccounts: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
  onUpdateSettings: (newSettings: AppSettings) => void;
}

export const Header: React.FC<HeaderProps> = ({
  streak,
  user,
  settings,
  onOpenAccounts,
  onOpenSettings,
  onToggleSound,
  onUpdateSettings,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 w-full max-w-5xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2"
    >
      {/* Brand Logo & Name */}
      <motion.div
        whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        transition={springBouncy}
        className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none shrink-0"
      >
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-[var(--highlight)] to-[var(--highlight-hover)] flex items-center justify-center shadow-lg shadow-[var(--highlight)]/30 border border-white/30">
          <Flame className="w-4 h-4 sm:w-6 sm:h-6 text-[#091540] fill-[#091540] animate-flame" />
        </div>
        <div>
          <span className="text-lg sm:text-2xl font-black tracking-tight text-white font-bubbly">
            Pomo<span className="text-[var(--highlight)]">Granite</span>
          </span>
          <div className="hidden sm:flex items-center gap-1 -mt-1 text-[9px] sm:text-[10px] text-[var(--accent)] font-bold tracking-wider uppercase">
            <span>Harmonized Timer</span>
          </div>
        </div>
      </motion.div>

      {/* Right Action Cluster */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Ambient Noise Selector */}
        <AmbientSoundPlayer
          currentSound={settings.ambientSound}
          volume={settings.ambientVolume}
          onUpdateSound={(s) => onUpdateSettings({ ...settings, ambientSound: s })}
          onUpdateVolume={(v) => onUpdateSettings({ ...settings, ambientVolume: v })}
        />

        {/* Master Sound FX Toggle */}
        <BouncyButton
          variant="ghost"
          size="icon"
          onClick={onToggleSound}
          title={settings.soundEnabled ? 'Mute Chimes (M)' : 'Unmute Chimes (M)'}
          className="text-[var(--accent)] hover:text-white p-2 sm:p-2.5"
        >
          {settings.soundEnabled ? (
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />
          )}
        </BouncyButton>

        {/* Fullscreen Toggle (Desktop only) */}
        <BouncyButton
          variant="ghost"
          size="icon"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="hidden md:inline-flex text-[var(--accent)] hover:text-white p-2.5"
        >
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </BouncyButton>

        {/* Accounts & Streak Tracker Pill */}
        <motion.button
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92, y: 2 }}
          transition={springBouncy}
          onClick={onOpenAccounts}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-[var(--bg-card)]/90 backdrop-blur-md border-2 border-[var(--border-subtle)] hover:border-[var(--accent)] shadow-md cursor-pointer transition-colors"
          title="Open Focus Streak Tracker & Accounts Menu"
        >
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-xl bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent)]">
            <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </div>

          <span className="hidden lg:inline text-xs font-bold text-white max-w-[80px] truncate">
            {user.name}
          </span>

          {/* Glowing Streak Pill */}
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--highlight)]/20 text-[var(--highlight)] border border-[var(--highlight)]/40 font-black text-[11px] sm:text-xs shadow-sm">
            <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[var(--highlight)] animate-flame" />
            <span>{streak.currentStreak}d</span>
          </div>
        </motion.button>

        {/* Settings Button */}
        <BouncyButton
          variant="secondary"
          size="icon"
          onClick={onOpenSettings}
          title="Open Settings"
          className="border-[var(--border-subtle)] p-2 sm:p-2.5"
        >
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { rotate: 90 }}
            transition={springBouncy}
          >
            <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent)]" />
          </motion.div>
        </BouncyButton>
      </div>
    </motion.header>
  );
};
