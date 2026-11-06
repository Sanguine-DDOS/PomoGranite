import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CloudRain, Waves, Radio, Wind, Volume2, Sparkles } from 'lucide-react';
import { AmbientSoundType } from '../../types';
import { BouncyCard } from '../common/BouncyCard';
import { BouncyButton } from '../common/BouncyButton';
import { springSmooth } from '../../utils/motion';

interface AmbientSoundCardProps {
  currentSound: AmbientSoundType;
  volume: number;
  onUpdateSound: (sound: AmbientSoundType) => void;
  onUpdateVolume: (volume: number) => void;
}

export const AmbientSoundCard: React.FC<AmbientSoundCardProps> = ({
  currentSound,
  volume,
  onUpdateSound,
  onUpdateVolume,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const soundList: { id: AmbientSoundType; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'rain',
      label: 'Rainfall',
      desc: 'Gentle raindrops on glass',
      icon: <CloudRain className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
    {
      id: 'waves',
      label: 'Ocean Waves',
      desc: 'Rhythmic surf roll',
      icon: <Waves className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
    {
      id: 'brown-noise',
      label: 'Brown Noise',
      desc: 'Deep warm focus rumble',
      icon: <Wind className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
    {
      id: 'drone',
      label: 'Harmonic Drone',
      desc: 'Binaural 432Hz hum',
      icon: <Radio className="w-3.5 h-3.5 text-[var(--accent)]" />,
    },
  ];

  return (
    <BouncyCard className="p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-main)] text-sm">Focus Soundscapes</h3>
              <p className="text-[11px] text-[var(--text-muted)] font-normal">
                Synthesized ambient noise
              </p>
            </div>
          </div>

          <BouncyButton
            size="sm"
            variant={currentSound !== 'none' ? 'primary' : 'ghost'}
            onClick={() => onUpdateSound(currentSound !== 'none' ? 'none' : 'rain')}
            className="text-xs px-2.5 py-1"
          >
            {currentSound !== 'none' ? 'Mute' : 'Play'}
          </BouncyButton>
        </div>

        {/* Sound Selection Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          {soundList.map((item) => {
            const isActive = currentSound === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={springSmooth}
                onClick={() => onUpdateSound(isActive ? 'none' : item.id)}
                className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--text-main)] shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 text-[var(--text-muted)] hover:border-[var(--accent)]/40 hover:text-[var(--text-main)]'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  {item.icon}
                  <span className="text-xs font-medium text-[var(--text-main)]">{item.label}</span>
                </div>
                <p className="text-[10px] text-[var(--text-subtle)] truncate">{item.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Volume slider */}
      {currentSound !== 'none' && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1 font-medium">
            <div className="flex items-center gap-1.5">
              <Volume2 className="w-3 h-3 text-[var(--accent)]" />
              <span>Volume</span>
            </div>
            <span>{volume}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            value={volume}
            onChange={(e) => onUpdateVolume(Number(e.target.value))}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>
      )}
    </BouncyCard>
  );
};
