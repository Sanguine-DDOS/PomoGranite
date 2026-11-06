import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Target,
  ListTodo,
} from 'lucide-react';
import { Task } from '../../types';
import { BouncyButton } from '../common/BouncyButton';
import { BouncyCard } from '../common/BouncyCard';
import { springBouncy, springSmooth } from '../../utils/motion';

interface TaskManagerProps {
  tasks: Task[];
  activeTaskId: string | null;
  onSelectActiveTask: (taskId: string | null) => void;
  onAddTask: (title: string, estimatedPomodoros: number) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({
  tasks,
  activeTaskId,
  onSelectActiveTask,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [estimatedCount, setEstimatedCount] = useState(2);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim(), estimatedCount);
    setTaskTitle('');
    setEstimatedCount(2);
    setIsAdding(false);
  };

  const handleToggle = (task: Task) => {
    onToggleTask(task.id);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ...springSmooth }}
      className="w-full max-w-xl mx-auto mt-6"
    >
      <BouncyCard className="p-5">
        <div className="flex items-center justify-between pb-3.5 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent)]/30 flex items-center justify-center">
              <ListTodo className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-main)] text-sm">Focus Tasks</h3>
              <span className="text-xs text-[var(--text-muted)] font-normal">
                {completedCount} of {tasks.length} completed
              </span>
            </div>
          </div>

          <BouncyButton
            variant="secondary"
            size="sm"
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1.5 text-xs py-1.5 px-3"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </BouncyButton>
        </div>

        {/* Add Task Form Drawer */}
        <AnimatePresence>
          {isAdding && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={springSmooth}
              onSubmit={handleSubmit}
              className="mt-3.5 p-3.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] space-y-3 overflow-hidden"
            >
              <input
                type="text"
                placeholder="What are you focusing on?"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full bg-[var(--bg-card)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-[var(--text-main)] px-3 py-2 rounded-lg text-sm font-normal outline-none transition-colors placeholder:text-[var(--text-subtle)]"
                autoFocus
              />

              <div className="flex items-center justify-between flex-wrap gap-2 pt-0.5">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span>Pomodoros:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        type="button"
                        key={num}
                        onClick={() => setEstimatedCount(num)}
                        className={`w-6 h-6 rounded-md font-medium text-xs cursor-pointer transition-all ${
                          estimatedCount === num
                            ? 'bg-[var(--accent)] text-white shadow-xs'
                            : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)]/40 hover:text-[var(--text-main)]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <BouncyButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAdding(false)}
                    className="text-xs py-1 px-2.5"
                  >
                    Cancel
                  </BouncyButton>
                  <BouncyButton type="submit" variant="primary" size="sm" className="text-xs py-1 px-3">
                    Add
                  </BouncyButton>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Task List */}
        <div className="mt-3 space-y-1.5">
          {tasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-7 text-[var(--text-subtle)] text-xs font-normal"
            >
              No active tasks. Click &quot;New Task&quot; above to organize your session.
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {tasks.map((task) => {
                const isActive = activeTaskId === task.id;
                return (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={springBouncy}
                    whileHover={shouldReduceMotion ? undefined : { x: 2 }}
                    className={`group flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                      isActive
                        ? 'border-l-2 border-l-[var(--accent)] border-t-[var(--border-subtle)] border-r-[var(--border-subtle)] border-b-[var(--border-subtle)] bg-[var(--accent-subtle)]'
                        : task.completed
                        ? 'border-transparent bg-transparent opacity-50'
                        : 'border-transparent hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {/* Checkbox button */}
                      <button
                        onClick={() => handleToggle(task)}
                        className="cursor-pointer text-[var(--accent)] hover:text-[var(--text-main)] shrink-0 focus:outline-none"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" />
                        ) : (
                          <Circle className="w-4 h-4 text-[var(--border-subtle)] group-hover:text-[var(--accent)]" />
                        )}
                      </button>

                      <div
                        onClick={() => onSelectActiveTask(isActive ? null : task.id)}
                        className="flex-1 min-w-0 cursor-pointer"
                      >
                        <p
                          className={`text-sm truncate transition-all ${
                            task.completed
                              ? 'line-through text-[var(--text-subtle)]'
                              : isActive
                              ? 'text-[var(--text-main)] font-medium'
                              : 'text-[var(--text-main)]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[var(--text-muted)] font-normal">
                          <span>
                            {task.completedPomodoros} / {task.estimatedPomodoros} cycles
                          </span>
                          {isActive && (
                            <span className="inline-flex items-center gap-1 text-[var(--accent)] font-medium">
                              <Target className="w-3 h-3" /> Focus Target
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <BouncyButton
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteTask(task.id)}
                        className="opacity-0 group-hover:opacity-100 text-[var(--text-subtle)] hover:text-rose-400 p-1.5 transition-opacity"
                        title="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </BouncyButton>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </BouncyCard>
    </motion.div>
  );
};
