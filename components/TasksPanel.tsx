'use client';
import { useState } from 'react';
import { AppState, UserId, USERS, DEFAULT_TASKS } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface Props {
  state: AppState;
  onUpdate: (s: AppState) => void;
}

export default function TasksPanel({ state, onUpdate }: Props) {
  const [newTask, setNewTask] = useState('');
  const currentUser = state.currentUser!;
  const info = USERS[currentUser];
  const otherId: UserId = currentUser === 'muhammadyusuf' ? 'shavkatjon' : 'muhammadyusuf';
  const otherInfo = USERS[otherId];

  const addPersonalTask = () => {
    if (!newTask.trim()) return;
    const task = { id: uuidv4(), label: newTask.trim(), addedBy: currentUser };
    onUpdate({
      ...state,
      personalTasks: {
        ...state.personalTasks,
        [currentUser]: [...(state.personalTasks[currentUser] || []), task],
      },
    });
    setNewTask('');
  };

  const removePersonalTask = (taskId: string) => {
    onUpdate({
      ...state,
      personalTasks: {
        ...state.personalTasks,
        [currentUser]: (state.personalTasks[currentUser] || []).filter(t => t.id !== taskId),
      },
    });
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '20px 16px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.25em', color: 'var(--text-dim)', marginBottom: 20 }}>
        TOPSHIRIQLAR BOSHQARUVI
      </div>

      {/* Shared tasks */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.15em', color: 'var(--cyan)' }}>
            UMUMIY TOPSHIRIQLAR
          </div>
          <button className="btn btn-ghost" style={{ fontSize: 9 }} onClick={() => onUpdate({ ...state, sharedTasks: DEFAULT_TASKS })}>
            STANDARTGA QAYTARISH
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {state.sharedTasks.map((task, i) => (
            <div key={task.id} style={{
              display: 'flex', alignItems: 'flex-start', gap: 12,
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)',
            }}>
              <div style={{
                minWidth: 24, height: 24, borderRadius: 3,
                background: 'rgba(0,255,255,0.1)', border: '1px solid rgba(0,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--cyan)',
              }}>
                {i + 1}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, color: 'var(--text)', letterSpacing: '0.08em' }}>{task.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{task.description}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
                  {task.isWeekly && <span style={{ fontSize: 9, color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>📅 HAFTALIK</span>}
                  {task.inputFields && <span style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>✏️ {task.inputFields.join(' · ')}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My personal tasks */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.15em', color: info.color, marginBottom: 14, textShadow: `0 0 10px ${info.color}66` }}>
          {info.name.toUpperCase()} — SHAXSIY TOPSHIRIQLAR
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <input
            className="inp"
            placeholder="Yangi shaxsiy topshiriq..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addPersonalTask()}
          />
          <button
            className={`btn ${currentUser === 'muhammadyusuf' ? 'btn-cyan' : 'btn-red'}`}
            onClick={addPersonalTask}
          >
            + QO'SHISH
          </button>
        </div>

        {(state.personalTasks[currentUser] || []).length === 0 ? (
          <div style={{ fontSize: 12, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textAlign: 'center', padding: '16px 0' }}>
            Hozircha shaxsiy topshiriqlar yo'q
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(state.personalTasks[currentUser] || []).map(task => (
              <div key={task.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 12px',
                background: `${info.color}08`, border: `1px solid ${info.color}22`,
                borderRadius: 5,
              }}>
                <span style={{ fontSize: 13, color: 'var(--text)' }}>◆ {task.label}</span>
                <button
                  onClick={() => removePersonalTask(task.id)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: 16, padding: '0 6px' }}
                >✕</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Other user personal tasks — read only */}
      {(state.personalTasks[otherId] || []).length > 0 && (
        <div className="card" style={{ opacity: 0.5 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.15em', color: otherInfo.color, marginBottom: 12 }}>
            {otherInfo.name.toUpperCase()} — SHAXSIY (faqat ko'rish)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(state.personalTasks[otherId] || []).map(task => (
              <div key={task.id} style={{
                padding: '8px 12px', background: `${otherInfo.color}06`,
                border: `1px solid ${otherInfo.color}1a`, borderRadius: 5,
                fontSize: 13, color: 'var(--text-dim)',
              }}>
                ◆ {task.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
