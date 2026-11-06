import React, { useState, useEffect, useRef } from 'react';
import {
  TimerMode,
  AppSettings,
  StreakData,
  UserProfile,
  Achievement,
  Task,
} from './types';
import {
  loadSettings,
  saveSettings,
  loadStreakData,
  recordCompletedSession,
  loadUserProfile,
  saveUserProfile,
  addXpToUser,
  loadAchievements,
  checkAchievements,
  loadTasks,
  saveTasks,
  resetAllUserData,
} from './utils/storage';
import { soundEngine } from './utils/sound';
import { BackgroundMotion } from './components/background/BackgroundMotion';
import { Sidebar, ActiveView } from './components/sidebar/Sidebar';
import { WindowHeader } from './components/header/WindowHeader';
import { CuratedHero } from './components/dashboard/CuratedHero';
import { TimerDisplay } from './components/timer/TimerDisplay';
import { TaskManager } from './components/tasks/TaskManager';
import { StreakBentoCard } from './components/account/StreakBentoCard';
import { AmbientSoundCard } from './components/ambient/AmbientSoundCard';
import { AccountsModal } from './components/account/AccountsModal';
import { SettingsModal } from './components/settings/SettingsModal';
import { CelebrationBanner } from './components/celebration/CelebrationBanner';
import { motion, AnimatePresence } from 'framer-motion';
import { springSmooth } from './utils/motion';
import { applyThemeVariables } from './utils/colorUtils';

export const App: React.FC = () => {
  // Load persistent state
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [streak, setStreak] = useState<StreakData>(() => loadStreakData());
  const [user, setUser] = useState<UserProfile>(() => loadUserProfile());
  const [achievements, setAchievements] = useState<Achievement[]>(() => loadAchievements());
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  // Layout view state
  const [activeView, setActiveView] = useState<ActiveView>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarCloseTimer = useRef<number | null>(null);

  const handleSidebarOpen = () => {
    if (sidebarCloseTimer.current) {
      clearTimeout(sidebarCloseTimer.current);
      sidebarCloseTimer.current = null;
    }
    setIsSidebarOpen(true);
  };

  const handleSidebarCloseDelay = () => {
    if (sidebarCloseTimer.current) {
      clearTimeout(sidebarCloseTimer.current);
    }
    sidebarCloseTimer.current = window.setTimeout(() => {
      setIsSidebarOpen(false);
    }, 280); // 280ms grace delay to prevent accidental closing or flicker
  };

  const handleSidebarCloseImmediate = () => {
    if (sidebarCloseTimer.current) {
      clearTimeout(sidebarCloseTimer.current);
      sidebarCloseTimer.current = null;
    }
    setIsSidebarOpen(false);
  };

  const handleToggleSidebar = () => {
    if (sidebarCloseTimer.current) {
      clearTimeout(sidebarCloseTimer.current);
      sidebarCloseTimer.current = null;
    }
    setIsSidebarOpen((prev) => !prev);
  };

  // Keyboard accessibility: Escape key closes sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSidebarOpen) {
        handleSidebarCloseImmediate();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen]);

  // Timer state
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState<number>(() => settings.pomodoroDuration * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentCycle, setCurrentCycle] = useState<number>(1);

  // Modals state
  const [isAccountsOpen, setIsAccountsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [celebration, setCelebration] = useState<{
    type: 'pomodoro-complete' | 'streak-boost' | 'daily-goal-met' | null;
    message?: string;
  }>({ type: null });

  // Auto-hide edge detection and hover tracking:
  // - Approaching left edge (<= 18px) reveals overlay sidebar seamlessly
  // - Moving pointer inside sidebar (<= 250px) keeps it open
  // - Moving pointer outside (> 250px) auto-hides sidebar after 300ms grace period
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Don't auto-open if a modal is open
      if (isSettingsOpen || isAccountsOpen) return;

      // Far-left edge hover detection (within 18px of left edge)
      if (e.clientX <= 18) {
        if (sidebarCloseTimer.current) {
          clearTimeout(sidebarCloseTimer.current);
          sidebarCloseTimer.current = null;
        }
        setIsSidebarOpen(true);
        return;
      }

      // If sidebar is currently open:
      if (isSidebarOpen) {
        // Pointer is inside the sidebar drawer (240px + 10px leeway)
        if (e.clientX <= 250) {
          if (sidebarCloseTimer.current) {
            clearTimeout(sidebarCloseTimer.current);
            sidebarCloseTimer.current = null;
          }
        } else {
          // Pointer left sidebar area -> trigger grace delay before auto-hiding
          if (!sidebarCloseTimer.current) {
            sidebarCloseTimer.current = window.setTimeout(() => {
              setIsSidebarOpen(false);
              sidebarCloseTimer.current = null;
            }, 300);
          }
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (sidebarCloseTimer.current) {
        clearTimeout(sidebarCloseTimer.current);
        sidebarCloseTimer.current = null;
      }
    };
  }, [isSidebarOpen, isSettingsOpen, isAccountsOpen]);

  const activeTask = tasks.find((t) => t.id === activeTaskId) || null;

  // Apply theme and font to root HTML document
  useEffect(() => {
    applyThemeVariables(settings.theme, settings.customColors);
    document.documentElement.setAttribute('data-font', settings.font);
    document.body.className = `overflow-x-hidden selection:bg-[var(--accent)]/30 selection:text-[var(--text-main)]`;
  }, [settings.theme, settings.customColors, settings.font]);

  // Pause animations when tab is blurred or hidden to prevent desync & save power
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.documentElement.classList.add('tab-blurred');
      } else {
        document.documentElement.classList.remove('tab-blurred');
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Save settings on update
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Save tasks on update
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Dynamic Browser Tab Title
  useEffect(() => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const modeLabel = mode === 'pomodoro' ? 'Focus' : 'Break';
    document.title = `(${timeStr}) ${modeLabel} | PomoGranite Studio`;
  }, [timeLeft, mode]);

  // Get total duration in seconds for current mode
  const getTotalDuration = (targetMode: TimerMode = mode) => {
    if (targetMode === 'pomodoro') return settings.pomodoroDuration * 60;
    if (targetMode === 'shortBreak') return settings.shortBreakDuration * 60;
    return settings.longBreakDuration * 60;
  };

  // Switch Mode handler
  const handleSetMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(getTotalDuration(newMode));
  };

  // Adjust time (+5m / -1m)
  const handleAdjustTime = (seconds: number) => {
    setTimeLeft((prev) => Math.max(10, prev + seconds));
  };

  // Reset timer
  const handleResetTimer = () => {
    setIsRunning(false);
    setTimeLeft(getTotalDuration(mode));
  };

  // Skip timer
  const handleSkipTimer = () => {
    handleTimerCompletion();
  };

  // Timer Tick Interval
  useEffect(() => {
    let interval: number | null = null;
    if (isRunning) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  // Handle completion when timeLeft hits 0
  useEffect(() => {
    if (timeLeft === 0) {
      handleTimerCompletion();
    }
  }, [timeLeft]);

  // Timer completion logic
  const handleTimerCompletion = () => {
    setIsRunning(false);

    // Play chime sound
    if (settings.soundEnabled) {
      soundEngine.playAlarm(settings.alarmSound, settings.soundVolume);
    }

    if (mode === 'pomodoro') {
      // Record focus session and update streaks
      const { updatedStreak, streakIncremented, goalMet } = recordCompletedSession(
        settings.pomodoroDuration
      );
      setStreak(updatedStreak);

      // Award XP & Level
      const updatedUser = addXpToUser(25);
      setUser(updatedUser);

      // If an active task is selected, increment its completed pomodoros
      if (activeTaskId) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTaskId
              ? { ...t, completedPomodoros: t.completedPomodoros + 1 }
              : t
          )
        );
      }

      // Check achievements
      const totalSessions = Object.values(updatedStreak.history).reduce(
        (a, c) => a + c.sessions,
        0
      );
      const totalMinutes = Object.values(updatedStreak.history).reduce(
        (a, c) => a + c.minutes,
        0
      );
      const updatedAchievements = checkAchievements(
        updatedStreak,
        totalSessions,
        totalMinutes
      );
      setAchievements(updatedAchievements);

      // Determine Celebration
      if (goalMet) {
        setCelebration({ type: 'daily-goal-met' });
      } else if (streakIncremented) {
        setCelebration({ type: 'streak-boost' });
      } else {
        setCelebration({ type: 'pomodoro-complete' });
      }

      // Cycle calculation
      if (currentCycle >= settings.longBreakInterval) {
        setMode('longBreak');
        setTimeLeft(settings.longBreakDuration * 60);
        setCurrentCycle(1);
        if (settings.autoStartBreaks) setIsRunning(true);
      } else {
        setMode('shortBreak');
        setTimeLeft(settings.shortBreakDuration * 60);
        setCurrentCycle((prev) => prev + 1);
        if (settings.autoStartBreaks) setIsRunning(true);
      }
    } else {
      setMode('pomodoro');
      setTimeLeft(settings.pomodoroDuration * 60);
      if (settings.autoStartPomodoros) setIsRunning(true);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setIsRunning((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        handleResetTimer();
      } else if (e.key === 's' || e.key === 'S') {
        handleSkipTimer();
      } else if (e.key === 'm' || e.key === 'M') {
        setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, settings]);

  // Tasks actions
  const handleAddTask = (title: string, estimatedPomodoros: number) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      estimatedPomodoros,
      completedPomodoros: 0,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (activeTaskId === taskId) setActiveTaskId(null);
  };

  // Nav selection routing
  const handleNavSelect = (view: ActiveView) => {
    setActiveView(view);
    handleSidebarCloseImmediate();
  };

  // Reset all user data action
  const handleResetAllData = () => {
    const fresh = resetAllUserData();
    setStreak(fresh.streak);
    setTasks(fresh.tasks);
    setUser(fresh.user);
    setAchievements(fresh.achievements);
    setActiveTaskId(null);
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] overflow-x-hidden flex flex-col justify-between transition-colors duration-500">
      {/* Background Motion Waves & Atmospheric Effects */}
      <BackgroundMotion
        style={settings.motionStyle}
        isRunning={isRunning}
        intensity={settings.motionIntensity || 'balanced'}
      />

      {/* Floating Celebration Banner */}
      <CelebrationBanner
        type={celebration.type}
        message={celebration.message}
        onDismiss={() => setCelebration({ type: null })}
      />

      {/* ── Left Edge Hover Activation Trigger Strip (Desktop & Touch) ── */}
      <div
        onMouseEnter={handleSidebarOpen}
        className="fixed top-0 bottom-0 left-0 w-4.5 z-40 cursor-pointer pointer-events-auto"
        aria-hidden="true"
        title="Hover left edge to reveal navigation"
      />

      {/* ── Auto-Hide Overlay Navigation Drawer (Slides Over Content, Zero Layout Shift) ── */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Subtle Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={handleSidebarCloseImmediate}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40 cursor-pointer"
              aria-hidden="true"
            />

            {/* Sliding Overlay Sidebar */}
            <motion.div
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ type: 'tween', duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={handleSidebarOpen}
              onMouseLeave={handleSidebarCloseDelay}
              className="fixed top-0 bottom-0 left-0 w-60 z-50 shadow-2xl flex"
            >
              <Sidebar
                activeView={activeView}
                onSelectView={handleNavSelect}
                onOpenSettings={() => {
                  setIsSettingsOpen(true);
                  handleSidebarCloseImmediate();
                }}
                onOpenAccounts={() => {
                  setIsAccountsOpen(true);
                  handleSidebarCloseImmediate();
                }}
                onClose={handleSidebarCloseImmediate}
                streak={streak}
                user={user}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Studio Frame with High-Transparency Glassmorphism (Edge-to-Edge Continuity) */}
      <main className="relative z-10 w-full min-h-screen flex flex-col bg-[var(--bg-window)]/20 backdrop-blur-[1px] shadow-sm">
        {/* Top Window Navigation Bar */}
        <WindowHeader
          streak={streak}
          user={user}
          settings={settings}
          onOpenAccounts={() => setIsAccountsOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onToggleSound={() =>
            setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onUpdateSettings={setSettings}
          onToggleSidebar={handleToggleSidebar}
        />

        {/* Content Body: Full-Width Centered Main Stage (Zero Left Gaps, Pure Symmetry!) */}
        <div className="flex-1 w-full min-h-[640px] flex flex-col items-center">
          <div className="w-full max-w-4xl p-5 sm:p-7 flex-1 flex flex-col items-center overflow-y-auto">
            {/* Minimalist Session Status Bar */}
            <div className="w-full max-w-2xl mx-auto">
              <CuratedHero
                mode={mode}
                onSetMode={handleSetMode}
                isRunning={isRunning}
                onToggleTimer={() => setIsRunning(!isRunning)}
                streak={streak}
                activeTaskTitle={activeTask ? activeTask.title : null}
              />
            </div>

            {/* View Switching */}
            {activeView === 'all' && (
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Centered Large Hero Timer */}
                <div className="flex justify-center">
                  <TimerDisplay
                    mode={mode}
                    timeLeft={timeLeft}
                    totalDuration={getTotalDuration(mode)}
                    isRunning={isRunning}
                    currentCycle={currentCycle}
                    totalCycles={settings.longBreakInterval}
                    activeTask={activeTask}
                    onSetMode={handleSetMode}
                    onToggleTimer={() => setIsRunning(!isRunning)}
                    onResetTimer={handleResetTimer}
                    onSkipTimer={handleSkipTimer}
                    onAdjustTime={handleAdjustTime}
                    showModeSwitcher={true}
                    compact={false}
                  />
                </div>

                {/* Centered Integrated Focus Tasks Checklist */}
                <TaskManager
                  tasks={tasks}
                  activeTaskId={activeTaskId}
                  onSelectActiveTask={setActiveTaskId}
                  onAddTask={handleAddTask}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              </div>
            )}

            {activeView === 'tasks' && (
              <div className="max-w-2xl mx-auto py-4">
                <TaskManager
                  tasks={tasks}
                  activeTaskId={activeTaskId}
                  onSelectActiveTask={setActiveTaskId}
                  onAddTask={handleAddTask}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              </div>
            )}

            {/* Statistics View: Focus Momentum & Ambient Sound Companion */}
            {activeView === 'streak' && (
              <div className="max-w-2xl mx-auto space-y-5 py-2">
                <div className="text-center mb-2">
                  <h3 className="text-base font-semibold text-[var(--text-main)] tracking-tight">
                    Focus Momentum & Statistics
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Cadence, daily consistency & ambient studio companion
                  </p>
                </div>

                {/* Focus Momentum Bento Card (Moved from Dashboard) */}
                <StreakBentoCard
                  streak={streak}
                  onOpenAccounts={() => setIsAccountsOpen(true)}
                />

                {/* Ambient Soundscapes Companion (Moved from Dashboard) */}
                <AmbientSoundCard
                  currentSound={settings.ambientSound}
                  volume={settings.ambientVolume}
                  onUpdateSound={(s) =>
                    setSettings((prev) => ({ ...prev, ambientSound: s }))
                  }
                  onUpdateVolume={(v) =>
                    setSettings((prev) => ({ ...prev, ambientVolume: v }))
                  }
                />
              </div>
            )}

            {activeView === 'ambient' && (
              <div className="max-w-xl mx-auto py-6">
                <AmbientSoundCard
                  currentSound={settings.ambientSound}
                  volume={settings.ambientVolume}
                  onUpdateSound={(s) =>
                    setSettings((prev) => ({ ...prev, ambientSound: s }))
                  }
                  onUpdateVolume={(v) =>
                    setSettings((prev) => ({ ...prev, ambientVolume: v }))
                  }
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Hotkey Cue */}
      <div className="text-center py-2.5 text-[11px] text-[var(--text-subtle)] select-none pointer-events-none">
        <span>Hotkeys:</span> Space (Play/Pause) · R (Reset) · S (Skip) · M (Mute Chimes)
      </div>

      {/* Accounts & Focus Streak Tracker Modal */}
      <AccountsModal
        isOpen={isAccountsOpen}
        onClose={() => setIsAccountsOpen(false)}
        streak={streak}
        user={user}
        achievements={achievements}
        onUpdateUser={(updated) => {
          setUser(updated);
          saveUserProfile(updated);
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        onResetAllData={handleResetAllData}
      />
    </div>
  );
};

export default App;
