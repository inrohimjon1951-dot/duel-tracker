// lib/storage.ts
import { AppState, UserProgress, UserId, BattleMode, DEFAULT_TASKS } from './types';
import { format } from 'date-fns';

const STORAGE_KEY = 'duel_tracker_v1';

export function today(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function getDefaultUserProgress(userId: UserId): UserProgress {
  return {
    userId,
    currentStreak: 0,
    longestStreak: 0,
    totalXP: 0,
    history: [],
    taskHistory: {},
    currentDay: 0,
    lastActiveDate: null,
    isAlive: true,
    achievements: [],
    personalTasks: [],
  };
}

export function getDefaultState(): AppState {
  return {
    registered: false,
    currentUser: null,
    battleMode: 'mode10',
    users: {
      muhammadyusuf: getDefaultUserProgress('muhammadyusuf'),
      shavkatjon: getDefaultUserProgress('shavkatjon'),
    },
    sharedTasks: DEFAULT_TASKS,
    personalTasks: { muhammadyusuf: [], shavkatjon: [] },
    globalVersion: 1,
  };
}

export function loadState(): AppState {
  if (typeof window === 'undefined') return getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as AppState;
    // Ensure default tasks exist
    if (!parsed.sharedTasks || parsed.sharedTasks.length === 0) {
      parsed.sharedTasks = DEFAULT_TASKS;
    }
    return parsed;
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getMaxDays(mode: BattleMode): number {
  return mode === 'mode10' ? 10 : 30;
}

export function getSegmentCount(mode: BattleMode): number {
  return mode === 'mode10' ? 10 : 30;
}

// Returns true if user failed today and should reset
export function checkReset(user: UserProgress, mode: BattleMode): boolean {
  if (!user.lastActiveDate) return false;
  const todayStr = today();
  if (user.lastActiveDate === todayStr) return false;

  if (mode === 'mode10') {
    // Any day missed = reset
    const last = new Date(user.lastActiveDate);
    const now = new Date(todayStr);
    const diffDays = Math.floor((now.getTime() - last.getTime()) / 86400000);
    return diffDays > 1;
  } else {
    // mode30: 2 consecutive days missed = reset
    // We track streak, if missed 2 days in a row reset
    const last = new Date(user.lastActiveDate);
    const now = new Date(todayStr);
    const diffDays = Math.floor((now.getTime() - last.getTime()) / 86400000);
    return diffDays > 2;
  }
}

export function resetUser(user: UserProgress): UserProgress {
  return {
    ...user,
    currentStreak: 0,
    currentDay: 0,
    taskHistory: {},
    isAlive: true,
  };
}

// Get today's task entry for a user+task
export function getTodayEntry(user: UserProgress, taskId: string, totalSegments: number) {
  const todayStr = today();
  const history = user.taskHistory[taskId] || [];
  const existing = history.find(e => e.date === todayStr);
  if (existing) return existing;
  return {
    date: todayStr,
    completedSegments: [],
    userInputs: {},
    reactions: {},
    totalSegments,
    dueDate: todayStr,
  };
}

// Check if a day's tasks are all completed (all segments filled for all tasks)
export function isDayComplete(user: UserProgress, tasks: { id: string }[], segments: number): boolean {
  const todayStr = today();
  for (const task of tasks) {
    const history = user.taskHistory[task.id] || [];
    const entry = history.find(e => e.date === todayStr);
    if (!entry || entry.completedSegments.length < segments) return false;
  }
  return true;
}

export function getCompletionRate(user: UserProgress, taskId: string, segments: number): { date: string; rate: number }[] {
  const history = user.taskHistory[taskId] || [];
  return history.slice(-14).map(e => ({
    date: e.date,
    rate: Math.round((e.completedSegments.length / segments) * 100),
  }));
}
