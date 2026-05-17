'use client';
import { AppState, UserId, USERS, TaskMeta } from '@/lib/types';
import { getTodayEntry, getSegmentCount, checkReset, resetUser, today } from '@/lib/storage';
import TaskTracker from './TaskTracker';
import ProgressChart from './ProgressChart';

interface Props {
  userId: UserId;
  state: AppState;
  onUpdate: (s: AppState) => void;
}

export default function UserColumn({ userId, state, onUpdate }: Props) {
  const user = state.users[userId];
  const info = USERS[userId];
  const isOwner = state.currentUser === userId;
  const segments = getSegmentCount(state.battleMode);
  const maxDays = state.battleMode === 'mode10' ? 10 : 30;
  const allTasks: TaskMeta[] = [
    ...state.sharedTasks,
    ...(state.personalTasks[userId] || []).map(pt => ({
      id: pt.id,
      label: pt.label,
      description: 'Shaxsiy topshiriq',
      userInput: false,
    })),
  ];

  const applyResetIfNeeded = (currentState: AppState) => {
    const u = currentState.users[userId];
    if (checkReset(u, currentState.battleMode)) {
      return { ...currentState, users: { ...currentState.users, [userId]: resetUser(u) } };
    }
    return currentState;
  };

  const handleToggle = (taskId: string, seg: number) => {
    if (!isOwner) return;
    const baseState = applyResetIfNeeded(state);
    const u = baseState.users[userId];
    const todayStr = today();
    const taskHist = u.taskHistory[taskId] || [];
    let entry = taskHist.find(e => e.date === todayStr);

    if (!entry) {
      entry = { date: todayStr, completedSegments: [], userInputs: {}, reactions: {}, totalSegments: segments, dueDate: todayStr };
    }

    const segs = entry.completedSegments.includes(seg)
      ? entry.completedSegments.filter((s: number) => s !== seg)
      : [...entry.completedSegments, seg];

    const updatedEntry = { ...entry, completedSegments: segs };
    const updatedHist = [...taskHist.filter(e => e.date !== todayStr), updatedEntry];

    const newTaskHistory = { ...u.taskHistory, [taskId]: updatedHist };

    const allDone = allTasks.every(t => {
      if (t.id === taskId) return segs.length === segments;
      const h = newTaskHistory[t.id] || [];
      const e = h.find((x: any) => x.date === todayStr);
      return e && e.completedSegments.length === segments;
    });

    let newStreak = u.currentStreak;
    let newDay = u.currentDay;
    let newXP = u.totalXP;

    if (allDone && u.lastActiveDate !== todayStr) {
      newStreak = u.currentStreak + 1;
      newDay = Math.min(u.currentDay + 1, maxDays);
      newXP = u.totalXP + allTasks.length * segments;
    }

    const updatedUser = {
      ...u,
      taskHistory: newTaskHistory,
      lastActiveDate: todayStr,
      currentStreak: newStreak,
      currentDay: newDay,
      longestStreak: Math.max(u.longestStreak, newStreak),
      totalXP: newXP,
    };

    onUpdate({ ...baseState, users: { ...baseState.users, [userId]: updatedUser } });
  };

  const handleInput = (taskId: string, field: string, val: string) => {
    if (!isOwner) return;
    const todayStr = today();
    const taskHist = user.taskHistory[taskId] || [];
    let entry = taskHist.find(e => e.date === todayStr);
    if (!entry) {
      entry = { date: todayStr, completedSegments: [], userInputs: {}, reactions: {}, totalSegments: segments, dueDate: todayStr };
    }
    const updatedEntry = { ...entry, userInputs: { ...(entry.userInputs || {}), [field]: val } };
    const updatedHist = [...taskHist.filter(e => e.date !== todayStr), updatedEntry];
    onUpdate({ ...state, users: { ...state.users, [userId]: { ...user, taskHistory: { ...user.taskHistory, [taskId]: updatedHist } } } });
  };

  const handleReact = (taskId: string, emoji: string) => {
    const todayStr = today();
    const taskHist = user.taskHistory[taskId] || [];
    let entry = taskHist.find(e => e.date === todayStr);
    if (!entry) return;
    const reactions = { ...(entry.reactions || {}) };
    if (reactions[emoji]) delete reactions[emoji];
    else reactions[emoji] = emoji;
    const updatedEntry = { ...entry, reactions };
    const updatedHist = [...taskHist.filter(e => e.date !== todayStr), updatedEntry];
    onUpdate({ ...state, users: { ...state.users, [userId]: { ...user, taskHistory: { ...user.taskHistory, [taskId]: updatedHist } } } });
  };

  const dayPct = maxDays > 0 ? Math.round((user.currentDay / maxDays) * 100) : 0;

  return (
    <div style={{ flex: 1, minWidth: 0, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Name + stats header */}
      <div style={{ textAlign: 'center', paddingBottom: 12, borderBottom: `1px solid ${info.color}22` }}>
        <div
          className="animate-flicker"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(13px, 2vw, 20px)',
            fontWeight: 900,
            letterSpacing: '0.12em',
            color: info.color,
            textShadow: info.glow,
          }}
        >
          {info.name.toUpperCase()}
        </div>

        <div style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
            <span>KUN {user.currentDay}/{maxDays}</span>
            <span>{user.currentStreak} 🔥 STREAK</span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
            <div style={{
              height: '100%',
              width: `${dayPct}%`,
              background: info.color,
              borderRadius: 2,
              boxShadow: `0 0 8px ${info.color}`,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </div>

        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 20 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: info.color, fontWeight: 700 }}>{user.totalXP}</div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}>NUR ✦</div>
          </div>
          <div style={{ width: 1, background: 'var(--border-dim)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: info.color, fontWeight: 700 }}>{user.longestStreak}</div>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}>REKORD</div>
          </div>
        </div>

        {user.currentDay >= maxDays && (
          <div style={{
            marginTop: 10, padding: '6px 16px',
            background: `${info.color}22`, border: `1px solid ${info.color}`,
            borderRadius: 4, fontFamily: 'var(--font-display)', fontSize: 11,
            color: info.color, textShadow: info.glow, letterSpacing: '0.2em',
          }}>
            ⚡ G'OLIB ⚡
          </div>
        )}
      </div>

      {/* Tasks */}
      <div>
        {allTasks.map(task => {
          const entry = getTodayEntry(user, task.id, segments);
          return (
            <TaskTracker
              key={task.id}
              task={task}
              userId={userId}
              segments={segments}
              completedSegs={entry.completedSegments}
              userInputs={entry.userInputs || {}}
              reactions={entry.reactions || {}}
              isOwner={isOwner}
              onToggle={(seg) => handleToggle(task.id, seg)}
              onInput={(field, val) => handleInput(task.id, field, val)}
              onReact={(emoji) => handleReact(task.id, emoji)}
            />
          );
        })}
      </div>

      {/* Chart */}
      <div className="card">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--text-dim)', marginBottom: 8 }}>
          SO'NGGI 14 KUN GRAFIGI
        </div>
        <ProgressChart user={user} userId={userId} segments={segments} tasks={allTasks} />
      </div>
    </div>
  );
}
