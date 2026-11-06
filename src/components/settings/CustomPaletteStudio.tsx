import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pipette, RotateCcw, Wand2, Check, Sparkles } from 'lucide-react';
import { CustomThemeColors } from '../../types';
import { CUSTOM_STARTER_PALETTES, StarterPalette } from '../../constants/themes';
import { isValidHex } from '../../utils/colorUtils';
import { springSmooth } from '../../utils/motion';

interface CustomPaletteStudioProps {
  customColors: CustomThemeColors;
  isCustomActive: boolean;
  onActivateCustom: () => void;
  onColorChange: (key: keyof CustomThemeColors, value: string) => void;
  onApplyStarter: (colors: CustomThemeColors) => void;
  onResetToDefault: () => void;
}

interface ColorPickerItemProps {
  label: string;
  description: string;
  colorKey: keyof CustomThemeColors;
  value: string;
  onChange: (val: string) => void;
}

const ColorPickerItem: React.FC<ColorPickerItemProps> = ({
  label,
  description,
  colorKey,
  value,
  onChange,
}) => {
  const [localVal, setLocalVal] = useState(value);

  useEffect(() => {
    setLocalVal(value);
  }, [value]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let text = e.target.value.trim();
    if (text.length > 0 && !text.startsWith('#')) {
      text = '#' + text;
    }
    setLocalVal(text);
    if (isValidHex(text)) {
      onChange(text);
    }
  };

  const handleColorPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalVal(val);
    onChange(val);
  };

  const safeHexForPicker =
    isValidHex(localVal) && localVal.length === 7 ? localVal : '#6EAB8E';

  return (
    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-subtle)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-highlight)] transition-colors">
      <div className="flex-1 min-w-0 pr-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-[var(--text-main)] truncate">
            {label}
          </span>
        </div>
        <p className="text-[10px] text-[var(--text-muted)] truncate">{description}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Hex Text Input */}
        <input
          type="text"
          value={localVal}
          onChange={handleTextChange}
          maxLength={9}
          spellCheck={false}
          className="w-18 px-1.5 py-1 text-center font-mono text-[11px] rounded bg-[var(--bg-primary)]/80 text-[var(--text-main)] border border-[var(--border-subtle)] focus:outline-none focus:border-[var(--accent)] transition-all uppercase"
          placeholder="#HEX"
          title={`Hex color code for ${label}`}
        />

        {/* Native Color Picker trigger */}
        <label
          className="relative w-7 h-7 rounded-md cursor-pointer border border-white/20 shadow-xs flex items-center justify-center transition-transform active:scale-95 overflow-hidden"
          style={{ backgroundColor: isValidHex(localVal) ? localVal : '#6EAB8E' }}
          title={`Click to pick color for ${label}`}
        >
          <input
            type="color"
            value={safeHexForPicker}
            onChange={handleColorPick}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
          />
          <Pipette className="w-3 h-3 text-white/70 drop-shadow-sm pointer-events-none" />
        </label>
      </div>
    </div>
  );
};

export const CustomPaletteStudio: React.FC<CustomPaletteStudioProps> = ({
  customColors,
  isCustomActive,
  onActivateCustom,
  onColorChange,
  onApplyStarter,
  onResetToDefault,
}) => {
  const [isExpanded, setIsExpanded] = useState(isCustomActive);

  // If custom becomes active from outside, make sure it's expanded
  useEffect(() => {
    if (isCustomActive) {
      setIsExpanded(true);
    }
  }, [isCustomActive]);

  const colorFields: Array<{
    key: keyof CustomThemeColors;
    label: string;
    description: string;
  }> = [
    {
      key: 'bgPrimary',
      label: 'Canvas Background',
      description: 'App backdrop & flowing waves',
    },
    {
      key: 'bgCard',
      label: 'Card Surfaces',
      description: 'Panels, modals & elevated cards',
    },
    {
      key: 'accent',
      label: 'Primary Accent',
      description: 'Active buttons, tabs & wave crests',
    },
    {
      key: 'highlight',
      label: 'Secondary Highlight',
      description: 'Badge accents, glows & progress',
    },
    {
      key: 'textMain',
      label: 'Main Typography',
      description: 'Headings & primary readable text',
    },
    {
      key: 'textMuted',
      label: 'Muted Typography',
      description: 'Subtitles, timers & secondary text',
    },
  ];

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        isCustomActive
          ? 'border-[var(--accent)] bg-[var(--accent-subtle)]/30 shadow-sm'
          : 'border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]/40 hover:border-[var(--accent)]/40'
      }`}
    >
      {/* Header Banner / Toggle */}
      <div
        data-testid="custom-palette-header"
        onClick={() => {
          if (!isCustomActive) {
            onActivateCustom();
          }
          setIsExpanded(!isExpanded);
        }}
        className="p-3.5 flex items-center justify-between cursor-pointer select-none"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center border shadow-xs transition-colors"
            style={{
              backgroundColor: customColors.bgCard,
              borderColor: customColors.accent,
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: customColors.accent }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-[var(--text-main)] text-sm tracking-tight">
                Custom Palette Studio
              </h4>
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[var(--accent)]/20 text-[var(--accent)]">
                Handcrafted
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Pick your own background, surface, accent & text colors
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isCustomActive && (
            <div className="w-5 h-5 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          )}
          <span className="text-xs text-[var(--accent)] font-medium hover:underline">
            {isExpanded ? 'Collapse' : 'Customize'}
          </span>
        </div>
      </div>

      {/* Expanded Customizer */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={springSmooth}
            className="px-3.5 pb-4 border-t border-[var(--border-subtle)] pt-3.5 space-y-3.5"
          >
            {/* Quick Inspiration Starters */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[var(--text-subtle)] flex items-center gap-1.5 uppercase tracking-wider">
                  <Wand2 className="w-3 h-3 text-[var(--accent)]" /> Quick Starter Harmonies
                </span>
                <span className="text-[10px] text-[var(--text-muted)]">
                  Click to jumpstart your palette
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {CUSTOM_STARTER_PALETTES.map((starter) => (
                  <button
                    key={starter.id}
                    data-testid={`starter-palette-${starter.id}`}
                    type="button"
                    onClick={() => onApplyStarter(starter.colors)}
                    className="flex items-center justify-between p-2 rounded-md bg-[var(--bg-card)]/80 border border-[var(--border-subtle)] hover:border-[var(--accent)]/60 text-left cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                    title={`${starter.name} — ${starter.description}`}
                  >
                    <span className="text-[11px] font-medium text-[var(--text-main)] truncate mr-1">
                      {starter.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: starter.colors.bgPrimary }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: starter.colors.accent }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: starter.colors.highlight }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Individual Color Pickers Grid */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[var(--text-subtle)] uppercase tracking-wider">
                  Individual Color Tokens
                </span>
                <span className="text-[10px] text-[var(--text-muted)]">
                  Supports dropper & hex input
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {colorFields.map((field) => (
                  <ColorPickerItem
                    key={field.key}
                    label={field.label}
                    description={field.description}
                    colorKey={field.key}
                    value={customColors[field.key]}
                    onChange={(newVal) => onColorChange(field.key, newVal)}
                  />
                ))}
              </div>
            </div>

            {/* Live Visual Preview Bento Card */}
            <div>
              <span className="text-[11px] font-medium text-[var(--text-subtle)] uppercase tracking-wider block mb-1.5">
                Live Contrast & Harmony Preview
              </span>
              <div
                className="p-3.5 rounded-xl border transition-colors relative overflow-hidden"
                style={{
                  backgroundColor: customColors.bgPrimary,
                  borderColor: customColors.accent + '33',
                }}
              >
                {/* Mini card nested inside canvas */}
                <div
                  className="p-3 rounded-lg border flex items-center justify-between"
                  style={{
                    backgroundColor: customColors.bgCard,
                    borderColor: 'rgba(255,255,255,0.08)',
                  }}
                >
                  <div>
                    <h5
                      className="text-xs font-semibold"
                      style={{ color: customColors.textMain }}
                    >
                      Focus Studio Session
                    </h5>
                    <p
                      className="text-[11px] mt-0.5"
                      style={{ color: customColors.textMuted }}
                    >
                      25:00 Focus • 4 Cycles Goal
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: customColors.highlight + '20',
                        color: customColors.highlight,
                      }}
                    >
                      +25 XP
                    </span>
                    <button
                      type="button"
                      className="px-2.5 py-1 text-xs font-medium rounded-md shadow-xs"
                      style={{
                        backgroundColor: customColors.accent,
                        color: '#ffffff',
                      }}
                    >
                      Start Focus
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Studio Actions */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={onResetToDefault}
                className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Custom Colors to Default
              </button>

              {!isCustomActive && (
                <button
                  type="button"
                  onClick={onActivateCustom}
                  className="px-3 py-1.5 rounded-md text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                >
                  Activate Custom Palette
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
