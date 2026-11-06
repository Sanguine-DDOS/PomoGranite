import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  LayoutGrid,
  ListTodo,
  BarChart3,
  Settings,
  User,
  X,
} from 'lucide-react';
import { StreakData, UserProfile } from '../../types';
import { springBouncy } from '../../utils/motion';

export type ActiveView = 'all' | 'timer' | 'streak' | 'tasks' | 'ambient' | 'badges';

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onOpenSettings: () => void;
  onOpenAccounts: () => void;
  onClose?: () => void;
  streak: StreakData;
  user: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  onOpenSettings,
  onOpenAccounts,
  onClose,
  streak,
  user,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const navItems: { id: ActiveView; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Dashboard', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks', icon: <ListTodo className="w-4 h-4" /> },
    { id: 'streak', label: 'Statistics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-60 h-full bg-[var(--bg-sidebar)]/90 backdrop-blur-xl border-r border-[var(--border-subtle)] flex flex-col justify-between py-4 px-3 select-none shadow-2xl">
      {/* Top Brand & Close button */}
      <div>
        <div className="flex items-center justify-between px-3 py-3 mb-5">
          <div>
            <h1 className="text-sm font-semibold text-[var(--text-main)] tracking-tight leading-none">
              Pomo<span className="text-[var(--accent)]">Granite</span>
            </h1>
            <span className="text-[10px] text-[var(--text-subtle)] tracking-wide">
              Deep Work Studio
            </span>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Close Navigation (Esc)"
              aria-label="Close navigation sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Item List */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeView === item.id || 
              (item.id === 'streak' && activeView === 'badges');
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={springBouncy}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border-l-2 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--text-main)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.04]'
                }`}
              >
                <span className={isActive ? 'text-[var(--accent)]' : ''}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Settings */}
      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
        {/* Settings button */}
        <motion.button
          type="button"
          whileHover={shouldReduceMotion ? undefined : { x: 3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border-l-2 border-transparent text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.04] cursor-pointer transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Preferences</span>
        </motion.button>

        {/* User Mini Profile */}
        <motion.button
          type="button"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          onClick={onOpenAccounts}
          className="w-full flex items-center gap-2.5 p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/40 transition-all cursor-pointer text-left shadow-xs"
        >
          <div className="w-7 h-7 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-[var(--accent)]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-main)] truncate">{user.name}</span>
              <span className="text-[9px] font-semibold text-[var(--text-subtle)] px-1 rounded bg-[var(--bg-card-subtle)]">
                Lv.{user.level}
              </span>
            </div>
            <div className="text-[10px] text-[var(--text-subtle)] truncate mt-0.5">
              {streak.currentStreak}d streak
            </div>
          </div>
        </motion.button>
      </div>
    </aside>
  );
};
