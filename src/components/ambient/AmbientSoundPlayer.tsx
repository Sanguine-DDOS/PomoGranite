import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, Waves, Radio, Wind, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { AmbientSoundType } from '../../types';
import { soundEngine } from '../../utils/sound';
import { BouncyButton } from '../common/BouncyButton';

interface AmbientSoundPlayerProps {
  currentSound: AmbientSoundType;
  volume: number;
  onUpdateSound: (sound: AmbientSoundType) => void;
  onUpdateVolume: (volume: number) => void;
}

export const AmbientSoundPlayer: React.FC<AmbientSoundPlayerProps> = ({
  currentSound,
  volume,
  onUpdateSound,
  onUpdateVolume,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync ambient sound with sound engine
  useEffect(() => {
    soundEngine.startAmbient(currentSound, volume);
    return () => {
      soundEngine.stopAmbient();
    };
  }, [currentSound]);

  useEffect(() => {
    soundEngine.setAmbientVolume(volume);
  }, [volume]);

  // Reliable click-outside detection immune to backdrop-filter stacking contexts
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen]);

  const soundOptions: { id: AmbientSoundType; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: 'Muted', icon: <VolumeX className="w-4 h-4" /> },
    { id: 'rain', label: 'Rainfall', icon: <CloudRain className="w-4 h-4" /> },
    { id: 'waves', label: 'Ocean Waves', icon: <Waves className="w-4 h-4" /> },
    { id: 'brown-noise', label: 'Brown Noise', icon: <Wind className="w-4 h-4" /> },
    { id: 'drone', label: 'Harmonic Drone', icon: <Radio className="w-4 h-4" /> },
  ];

  const currentOption = soundOptions.find((o) => o.id === currentSound) || soundOptions[0];

  const handleSelectSound = (soundId: AmbientSoundType) => {
    soundEngine.playBouncyClick();
    onUpdateSound(soundId);
  };

  return (
    <div ref={containerRef} className="relative z-50">
      <BouncyButton
        variant={currentSound !== 'none' ? 'primary' : 'secondary'}
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 cursor-pointer select-none"
        title="Ambient Focus Soundscapes"
      >
        {currentOption.icon}
        <span className="hidden sm:inline text-xs font-medium">{currentOption.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </BouncyButton>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-64 p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-2xl z-50 text-[var(--text-main)] hardware-accel backdrop-blur-xl"
            style={{ pointerEvents: 'auto' }}
          >
            {/* Header info */}
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-[var(--border-subtle)] select-none">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Ambient Noise
              </span>
              <button
                type="button"
                onClick={() => handleSelectSound(currentSound === 'none' ? 'rain' : 'none')}
                className="text-xs text-[var(--accent)] hover:underline font-medium cursor-pointer"
                title={currentSound !== 'none' ? 'Click to Mute' : 'Click to Play'}
              >
                {currentSound !== 'none' ? `${volume}%` : 'Off'}
              </button>
            </div>

            {/* Clickable Sound List */}
            <div className="space-y-1 mb-3">
              {soundOptions.map((opt) => {
                const isActive = currentSound === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectSound(opt.id);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/40 shadow-xs font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.06] border border-transparent active:scale-[0.99]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}>
                        {opt.icon}
                      </span>
                      <span>{opt.label}</span>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_6px_var(--accent-glow)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Volume Slider if sound active */}
            {currentSound !== 'none' && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)] select-none">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1.5 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Volume</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--accent)]">{volume}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={volume}
                  onChange={(e) => onUpdateVolume(Number(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer h-1.5 rounded-lg bg-[var(--bg-primary)]"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
