import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Flame,
  Settings,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Menu,
} from 'lucide-react';
import { StreakData, UserProfile, AppSettings } from '../../types';
import { BouncyButton } from '../common/BouncyButton';
import { AmbientSoundPlayer } from '../ambient/AmbientSoundPlayer';
import { springBouncy } from '../../utils/motion';

interface WindowHeaderProps {
  streak: StreakData;
  user: UserProfile;
  settings: AppSettings;
  onOpenAccounts: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onToggleSidebar?: () => void;
  onToggleMobileSidebar?: () => void;
}

export const WindowHeader: React.FC<WindowHeaderProps> = ({
  streak,
  user,
  settings,
  onOpenAccounts,
  onOpenSettings,
  onToggleSound,
  onUpdateSettings,
  onToggleSidebar,
  onToggleMobileSidebar,
}) => {
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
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

  const handleToggle = onToggleSidebar || onToggleMobileSidebar;

  return (
    <div className="relative z-30 flex items-center justify-between px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-window)]/60 backdrop-blur-md select-none">
      {/* Left: Navigation Toggle + Brand */}
      <div className="flex items-center gap-3">
        {/* Navigation menu button (Always available for tap / click / keyboard) */}
        <button
          type="button"
          onClick={handleToggle}
          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] border border-transparent hover:border-[var(--border-subtle)] transition-all cursor-pointer"
          title="Toggle Navigation Menu (or hover left edge)"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Brand */}
        <div className="flex items-center">
          <span className="text-sm font-semibold text-[var(--text-main)] tracking-tight">
            Pomo<span className="text-[var(--accent)]">Granite</span>
          </span>
          <span className="hidden sm:inline text-xs text-[var(--text-subtle)] ml-2">· Deep Work Studio</span>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2">
        {/* Ambient Noise Selector */}
        <AmbientSoundPlayer
          currentSound={settings.ambientSound}
          volume={settings.ambientVolume}
          onUpdateSound={(s) => onUpdateSettings({ ...settings, ambientSound: s })}
          onUpdateVolume={(v) => onUpdateSettings({ ...settings, ambientVolume: v })}
        />

        {/* Sound FX Toggle */}
        <BouncyButton
          variant="ghost"
          size="icon"
          onClick={onToggleSound}
          title={settings.soundEnabled ? 'Mute Chimes (M)' : 'Unmute Chimes (M)'}
          className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-2"
        >
          {settings.soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4 text-rose-400" />
          )}
        </BouncyButton>

        {/* Fullscreen Toggle */}
        <BouncyButton
          variant="ghost"
          size="icon"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="hidden md:inline-flex text-[var(--text-muted)] hover:text-[var(--text-main)] p-2"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </BouncyButton>

        {/* Streak Pill */}
        <motion.button
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={springBouncy}
          onClick={onOpenAccounts}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] text-xs cursor-pointer hover:border-[var(--accent)]/40 hover:text-[var(--text-main)] transition-colors"
          title="Open Focus Streak Tracker"
        >
          <Flame className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>{streak.currentStreak}d</span>
        </motion.button>

        {/* Settings Button */}
        <BouncyButton
          variant="ghost"
          size="icon"
          onClick={onOpenSettings}
          title="Open Settings"
          className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-2"
        >
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { rotate: 90 }}
            transition={springBouncy}
          >
            <Settings className="w-4 h-4" />
          </motion.div>
        </BouncyButton>
      </div>
    </div>
  );
};
