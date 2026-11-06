import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Palette,
  Sliders,
  Volume2,
  Sparkles,
  Type,
  Play,
  Check,
  X,
  Clock,
  Waves,
  Compass,
  Grid,
  CircleDot,
  RotateCcw,
  Zap,
  AlertTriangle,
} from 'lucide-react';
import {
  AppSettings,
  FontStyle,
  MotionStyle,
  AlarmSoundType,
  CustomThemeColors,
} from '../../types';
import { THEMES, DEFAULT_CUSTOM_COLORS } from '../../constants/themes';
import { FONTS } from '../../constants/fonts';
import { CustomPaletteStudio } from './CustomPaletteStudio';
import { BackgroundMotion } from '../background/BackgroundMotion';
import { BouncyButton } from '../common/BouncyButton';
import { soundEngine } from '../../utils/sound';
import {
  modalScaleVariant,
  backdropVariant,
  springBouncy,
  springSmooth,
} from '../../utils/motion';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onResetAllData?: () => void;
}

const MOTION_STYLES: Array<{
  id: MotionStyle;
  label: string;
  category: string;
  desc: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'fluid-orbs',
    label: 'Ambient Flow',
    category: 'Waves',
    desc: 'Multi-tier organic ambient waves with rich luminous crests and natural harmonic tides',
    icon: <Waves className="w-4 h-4 text-[var(--accent)]" />,
  },
  {
    id: 'breathing-rings',
    label: 'Luminous Rings',
    category: 'Concentric',
    desc: 'Soft atmospheric concentric halos gently expanding outside the timer with meditative calm',
    icon: <CircleDot className="w-4 h-4 text-[var(--accent)]" />,
  },
  {
    id: 'aurora',
    label: 'Northern Aurora',
    category: 'Curtains',
    desc: 'Silky polar light curtains undulating across the canvas with dual chromatic gradients',
    icon: <Sparkles className="w-4 h-4 text-[var(--accent)]" />,
  },
  {
    id: 'constellations',
    label: 'Constellations',
    category: 'Starlight',
    desc: 'Live drifting star nodes interconnecting with dynamic starlight vectors across deep space',
    icon: <Compass className="w-4 h-4 text-[var(--accent)]" />,
  },
  {
    id: 'zen-lines',
    label: 'Zen Horizon Grid',
    category: 'Synthwave',
    desc: 'Iconic retro synthwave horizon with theme-matching glowing sun and infinite animated perspective grid',
    icon: <Grid className="w-4 h-4 text-[var(--accent)]" />,
  },
  {
    id: 'off',
    label: 'Off / Pure Static',
    category: 'Stillness',
    desc: 'Zero ambient motion for complete visual stillness and maximum battery efficiency',
    icon: <X className="w-4 h-4 text-[var(--text-muted)]" />,
  },
];

const PACING_PRESETS = [
  {
    label: 'Standard 25/5',
    desc: 'Classic Pomodoro',
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15,
    interval: 4,
  },
  {
    label: 'Deep Work 50/10',
    desc: 'Extended Flow',
    pomodoro: 50,
    shortBreak: 10,
    longBreak: 25,
    interval: 3,
  },
  {
    label: 'Ultradian 90/20',
    desc: 'High Intensity',
    pomodoro: 90,
    shortBreak: 20,
    longBreak: 30,
    interval: 2,
  },
  {
    label: 'Sprint 15/3',
    desc: 'Quick Tasks',
    pomodoro: 15,
    shortBreak: 3,
    longBreak: 10,
    interval: 4,
  },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetAllData,
}) => {
  const [activeSection, setActiveSection] = useState<
    'theme' | 'timer' | 'sound' | 'motion'
  >('theme');
  const [themeMode, setThemeMode] = useState<'curated' | 'custom'>(
    settings.theme === 'custom' ? 'custom' : 'curated'
  );
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Keep themeMode in sync if external theme changes to/from custom
  useEffect(() => {
    if (settings.theme === 'custom') {
      setThemeMode('custom');
    }
  }, [settings.theme]);

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if (showResetConfirm) {
          setShowResetConfirm(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, showResetConfirm]);

  if (!isOpen) return null;

  const update = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    onUpdateSettings({ ...settings, [key]: value });
  };

  const handleTestAlarm = (soundType: AlarmSoundType) => {
    soundEngine.playAlarm(soundType, settings.soundVolume);
  };

  const currentCustomColors = settings.customColors || DEFAULT_CUSTOM_COLORS;

  const handleCustomColorChange = (key: keyof CustomThemeColors, value: string) => {
    onUpdateSettings({
      ...settings,
      theme: 'custom',
      customColors: {
        ...currentCustomColors,
        [key]: value,
      },
    });
  };

  const handleApplyStarterPalette = (starterColors: CustomThemeColors) => {
    onUpdateSettings({
      ...settings,
      theme: 'custom',
      customColors: starterColors,
    });
  };

  const handleResetCustomColors = () => {
    onUpdateSettings({
      ...settings,
      theme: 'custom',
      customColors: DEFAULT_CUSTOM_COLORS,
    });
  };

  const handleActivateCustom = () => {
    setThemeMode('custom');
    onUpdateSettings({
      ...settings,
      theme: 'custom',
      customColors: currentCustomColors,
    });
  };

  const handleApplyPreset = (p: typeof PACING_PRESETS[0]) => {
    onUpdateSettings({
      ...settings,
      pomodoroDuration: p.pomodoro,
      shortBreakDuration: p.shortBreak,
      longBreakDuration: p.longBreak,
      longBreakInterval: p.interval,
    });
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

          {/* Header */}
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div className="w-9 h-9 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center">
              <Sliders className="w-5 h-5 text-[var(--accent)]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-main)] tracking-tight">
                Studio Preferences
              </h2>
              <p className="text-xs text-[var(--text-muted)] font-normal">
                Customize colors, session pacing, motion & typography
              </p>
            </div>
          </div>

          {/* Clean Segmented Tab Navigation */}
          <div className="flex gap-1.5 my-4 p-1 bg-[var(--bg-card-subtle)] rounded-lg border border-[var(--border-subtle)] overflow-x-auto">
            <button
              onClick={() => setActiveSection('theme')}
              className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'theme'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              Palette & Themes
            </button>
            <button
              onClick={() => setActiveSection('timer')}
              className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'timer'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Intervals
            </button>
            <button
              onClick={() => setActiveSection('motion')}
              className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'motion'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Motion & Font
            </button>
            <button
              onClick={() => setActiveSection('sound')}
              className={`flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'sound'
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30 shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              Chimes & Bells
            </button>
          </div>

          {/* ════════════ SECTION 1: THEMES & PALETTE (DECLUTTERED) ════════════ */}
          {activeSection === 'theme' && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springSmooth}
              className="space-y-3.5"
            >
              {/* De-clutter Mode Selector: Curated vs Custom */}
              <div className="flex items-center justify-between p-1 bg-[var(--bg-primary)]/60 rounded-lg border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setThemeMode('curated')}
                  className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    themeMode === 'curated'
                      ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-xs border border-[var(--border-subtle)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  Curated Palettes ({THEMES.length})
                </button>
                <button
                  type="button"
                  onClick={handleActivateCustom}
                  className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    themeMode === 'custom'
                      ? 'bg-[var(--accent-subtle)] text-[var(--accent)] shadow-xs border border-[var(--accent)]/30'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  Custom Studio Builder
                  {settings.theme === 'custom' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </button>
              </div>

              {/* View A: Custom Studio Builder */}
              {themeMode === 'custom' ? (
                <CustomPaletteStudio
                  customColors={currentCustomColors}
                  isCustomActive={settings.theme === 'custom'}
                  onActivateCustom={handleActivateCustom}
                  onColorChange={handleCustomColorChange}
                  onApplyStarter={handleApplyStarterPalette}
                  onResetToDefault={handleResetCustomColors}
                />
              ) : (
                /* View B: Clean Curated Palettes Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {THEMES.map((theme) => {
                    const isSelected = settings.theme === theme.id;
                    return (
                      <motion.div
                        key={theme.id}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                        transition={springBouncy}
                        onClick={() => update('theme', theme.id)}
                        className={`relative p-3.5 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-xs'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-[var(--text-main)] text-sm">
                                {theme.name}
                              </h4>
                              {theme.id === 'default' && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[var(--accent)]/20 text-[var(--accent)]">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">
                              {theme.tagline}
                            </p>
                          </div>
                          {isSelected && (
                            <div className="w-5 h-5 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </div>
                          )}
                        </div>

                        {/* Swatches */}
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[var(--border-subtle)]">
                          <span className="text-[11px] text-[var(--text-subtle)] mr-1">
                            Colors:
                          </span>
                          <div
                            className="w-5 h-5 rounded-full border border-white/20 shadow-xs"
                            style={{ backgroundColor: theme.colors.bgPrimary }}
                            title={`Primary: ${theme.colors.bgPrimary}`}
                          />
                          <div
                            className="w-5 h-5 rounded-full border border-white/20 shadow-xs"
                            style={{ backgroundColor: theme.colors.accent }}
                            title={`Accent: ${theme.colors.accent}`}
                          />
                          <div
                            className="w-5 h-5 rounded-full border border-white/20 shadow-xs"
                            style={{ backgroundColor: theme.colors.highlight }}
                            title={`Highlight: ${theme.colors.highlight}`}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ════════════ SECTION 2: TIMER INTERVALS (DECLUTTERED) ════════════ */}
          {activeSection === 'timer' && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springSmooth}
              className="space-y-4"
            >
              {/* Quick Pacing Presets */}
              <div>
                <span className="text-[11px] font-medium text-[var(--text-subtle)] uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-[var(--accent)]" /> Quick Pacing Presets
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PACING_PRESETS.map((p, idx) => {
                    const isCurrent =
                      settings.pomodoroDuration === p.pomodoro &&
                      settings.shortBreakDuration === p.shortBreak;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleApplyPreset(p)}
                        className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                          isCurrent
                            ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-xs'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
                        }`}
                      >
                        <div className="font-semibold text-xs text-[var(--text-main)]">
                          {p.label}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] mt-0.5">
                          {p.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Duration Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* Focus Duration */}
                <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-[var(--text-muted)] font-medium">Focus</span>
                    <span className="text-sm font-semibold text-[var(--accent)]">
                      {settings.pomodoroDuration}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="90"
                    step="5"
                    value={settings.pomodoroDuration}
                    onChange={(e) => update('pomodoroDuration', Number(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>

                {/* Short Break */}
                <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-[var(--text-muted)] font-medium">Short Rest</span>
                    <span className="text-sm font-semibold text-[var(--accent)]">
                      {settings.shortBreakDuration}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={settings.shortBreakDuration}
                    onChange={(e) => update('shortBreakDuration', Number(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>

                {/* Long Break */}
                <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-[var(--text-muted)] font-medium">Long Rest</span>
                    <span className="text-sm font-semibold text-[var(--accent)]">
                      {settings.longBreakDuration}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="45"
                    step="5"
                    value={settings.longBreakDuration}
                    onChange={(e) => update('longBreakDuration', Number(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>
              </div>

              {/* Long Break Interval Stepper */}
              <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-[var(--text-main)] text-xs">Long Rest Interval</h4>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Sessions completed before extended long break
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {[2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => update('longBreakInterval', num)}
                      className={`w-7 h-7 rounded-md font-medium text-xs cursor-pointer transition-all ${
                        settings.longBreakInterval === num
                          ? 'bg-[var(--accent)] text-white shadow-xs'
                          : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unified Auto-Start Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-[var(--text-main)] text-xs">Auto-start Breaks</h5>
                    <p className="text-[10px] text-[var(--text-muted)]">Begin rest after focus</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => update('autoStartBreaks', !settings.autoStartBreaks)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer border ${
                      settings.autoStartBreaks
                        ? 'bg-[var(--accent)] border-[var(--accent)]'
                        : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.autoStartBreaks ? 18 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="w-4.5 h-4.5 rounded-full bg-white shadow-xs"
                    />
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-[var(--text-main)] text-xs">Auto-start Focus</h5>
                    <p className="text-[10px] text-[var(--text-muted)]">Begin next session after break</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => update('autoStartPomodoros', !settings.autoStartPomodoros)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer border ${
                      settings.autoStartPomodoros
                        ? 'bg-[var(--accent)] border-[var(--accent)]'
                        : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.autoStartPomodoros ? 18 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="w-4.5 h-4.5 rounded-full bg-white shadow-xs"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ════════════ SECTION 3: MOTION & FONTS (EXPANDED DIVERSE MOTIONS) ════════════ */}
          {activeSection === 'motion' && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springSmooth}
              className="space-y-4"
            >
              {/* Motion Intensity Controller */}
              <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[var(--accent)]" />
                      Visual Motion Intensity
                    </span>
                    <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      Tune background opacity, illumination depth, and glow saturation
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--accent)] capitalize">
                    {settings.motionIntensity || 'balanced'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['subtle', 'balanced', 'vivid'] as const).map((lvl) => {
                    const isCurrent = (settings.motionIntensity || 'balanced') === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => update('motionIntensity', lvl)}
                        className={`py-1.5 px-2 rounded-md text-xs font-medium capitalize cursor-pointer transition-all ${
                          isCurrent
                            ? 'bg-[var(--accent)] text-white shadow-xs'
                            : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Background Motion Styles (8 Distinct Visual Identities + Off) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                    Ambient Motion Animations
                  </label>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {MOTION_STYLES.length} independent styles
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
                  {MOTION_STYLES.map((opt) => {
                    const isSelected = settings.motionStyle === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-motion-id={opt.id}
                        onClick={() => update('motionStyle', opt.id)}
                        className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-xs'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            {opt.icon}
                            <span className="font-semibold text-[var(--text-main)] text-xs">
                              {opt.label}
                            </span>
                            <span className="text-[9px] font-medium px-1.5 py-0.2 rounded bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                              {opt.category}
                            </span>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[var(--accent)] stroke-[2.5]" />
                          )}
                        </div>

                        {/* Live Animated Real-Time Mini Viewport Preview */}
                        <div className="relative w-full h-11 rounded-md overflow-hidden bg-[var(--bg-primary)] border border-[var(--border-subtle)] my-1.5">
                          {opt.id !== 'off' ? (
                            <BackgroundMotion
                              style={opt.id}
                              isRunning={true}
                              intensity={settings.motionIntensity || 'balanced'}
                              isMiniPreview={true}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-[var(--text-muted)] font-mono">
                              Static Solid Studio
                            </div>
                          )}
                        </div>

                        <p className="text-[10px] text-[var(--text-muted)] leading-relaxed">
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio Typography (8 Fonts) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5 text-[var(--accent)]" />
                    Studio Typography
                  </label>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    8 focus typefaces
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
                  {FONTS.map((font) => {
                    const isSelected =
                      settings.font === font.id ||
                      (font.id === 'inter' && settings.font === 'fredoka');

                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => update('font', font.id)}
                        className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-xs'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-[var(--text-main)]">
                              {font.name}
                            </span>
                            <span className="text-[9px] font-medium px-1.5 py-0.2 rounded bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                              {font.category}
                            </span>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[var(--accent)] stroke-[2.5]" />
                          )}
                        </div>

                        {/* Live Font Specimen Preview */}
                        <div
                          className="text-sm font-medium my-1 truncate text-[var(--text-main)]"
                          style={{ fontFamily: font.fontFamily }}
                        >
                          25:00 • Focus & Flow
                        </div>

                        <p className="text-[10px] text-[var(--text-muted)] truncate">
                          {font.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* ════════════ SECTION 4: CHIMES & BELLS ════════════ */}
          {activeSection === 'sound' && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={springSmooth}
              className="space-y-4"
            >
              {/* Master Sound FX Toggle */}
              <div className="p-3.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-[var(--text-main)] text-sm">Chimes & Bells</h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Synthesized audio chimes on timer completion
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => update('soundEnabled', !settings.soundEnabled)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer border ${
                    settings.soundEnabled
                      ? 'bg-[var(--accent)] border-[var(--accent)]'
                      : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
                  }`}
                >
                  <motion.div
                    animate={{ x: settings.soundEnabled ? 20 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    className="w-5 h-5 rounded-full bg-white shadow-xs"
                  />
                </button>
              </div>

              {/* Volume Slider */}
              <div className="p-3.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[var(--text-muted)] font-medium">
                    Chime Volume
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-main)]">
                    {settings.soundVolume}%
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={settings.soundVolume}
                  onChange={(e) => update('soundVolume', Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
              </div>

              {/* Alarm Sound Tone Selection */}
              <div>
                <label className="block text-xs font-medium text-[var(--text-main)] mb-2">
                  Completion Chime Tone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'marimba' as AlarmSoundType, label: 'Soft Marimba' },
                    { id: 'bell' as AlarmSoundType, label: 'Crystal Bell' },
                    { id: 'soft-harp' as AlarmSoundType, label: 'Gentle Harp' },
                    { id: 'zen-gong' as AlarmSoundType, label: 'Zen Singing Bowl' },
                  ].map((alarm) => (
                    <div
                      key={alarm.id}
                      className={`p-2.5 rounded-lg border flex items-center justify-between transition-all ${
                        settings.alarmSound === alarm.id
                          ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-xs'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => update('alarmSound', alarm.id)}
                        className="text-left font-medium text-xs text-[var(--text-main)] cursor-pointer flex-1"
                      >
                        {alarm.label}
                      </button>
                      <BouncyButton
                        size="sm"
                        variant={settings.alarmSound === alarm.id ? 'primary' : 'secondary'}
                        onClick={() => handleTestAlarm(alarm.id)}
                        title="Preview chime"
                        className="p-1 text-xs"
                      >
                        <Play className="w-3 h-3" />
                      </BouncyButton>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ════════════ FOOTER ACTIONS (DECLUTTERED) ════════════ */}
          <div className="mt-5 pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
            {onResetAllData ? (
              <div>
                {!showResetConfirm ? (
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm(true)}
                    className="text-xs text-[var(--text-subtle)] hover:text-rose-400 cursor-pointer transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset Data Options...
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Reset tasks, streak & level?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetAllData();
                        onClose();
                      }}
                      className="text-xs font-semibold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowResetConfirm(false)}
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <span />
            )}

            <BouncyButton
              variant="primary"
              size="md"
              onClick={onClose}
              className="text-xs py-1.5 px-4"
            >
              Done & Save
            </BouncyButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
