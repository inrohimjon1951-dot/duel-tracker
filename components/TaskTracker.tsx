'use client';
import { TaskMeta, UserId, USERS, EMOJI_REACTIONS } from '@/lib/types';
import { useState } from 'react';

interface Props {
  task: TaskMeta;
  userId: UserId;
  segments: number;
  completedSegs: number[];
  userInputs: Record<string, string>;
  reactions: Record<string, string>;
  isOwner: boolean;
  onToggle: (seg: number) => void;
  onInput: (field: string, val: string) => void;
  onReact: (emoji: string) => void;
}

export default function TaskTracker({
  task, userId, segments, completedSegs, userInputs, reactions, isOwner, onToggle, onInput, onReact
}: Props) {
  const user = USERS[userId];
  const color = user.color;
  const glow = user.glow;
  const pct = Math.round((completedSegs.length / segments) * 100);
  const [showInput, setShowInput] = useState(false);
  const [showReact, setShowReact] = useState(false);

  return (
    <div className="card" style={{
      marginBottom: 12,
      borderColor: completedSegs.length === segments ? `${color}66` : 'var(--border-dim)',
      transition: 'border-color 0.3s',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.1em', color }}>
            {task.label}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{task.description}</div>
          {task.isWeekly && (
            <span className="badge" style={{ background: `${color}22`, color, border: `1px solid ${color}44`, marginTop: 4, fontSize: 9 }}>
              HAFTALIK
            </span>
          )}
        </div>
        <div style={{ textAlign: 'right', minWidth: 48 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 900, color, textShadow: pct === 100 ? glow : 'none' }}>
            {pct}%
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{completedSegs.length}/{segments}</div>
        </div>
      </div>

      {/* Segment tracker (rectangle divided into N parts) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.min(segments, 10)}, 1fr)`,
        gap: 3,
        marginBottom: 10,
      }}>
        {Array.from({ length: segments }).map((_, i) => {
          const done = completedSegs.includes(i);
          return (
            <div
              key={i}
              className={`seg ${done ? (userId === 'muhammadyusuf' ? 'done-cyan' : 'done-red') : ''}`}
              onClick={() => isOwner && onToggle(i)}
              style={{
                height: 32,
                borderRadius: 3,
                cursor: isOwner ? 'pointer' : 'default',
                fontSize: 10,
                background: done ? color : 'rgba(255,255,255,0.03)',
                borderColor: done ? color : 'rgba(255,255,255,0.08)',
                color: done ? (userId === 'muhammadyusuf' ? '#000' : '#fff') : 'var(--text-dim)',
                boxShadow: done ? `0 0 8px ${color}88` : 'none',
              }}
              title={`Qism ${i + 1}`}
            >
              {i + 1}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 1, marginBottom: 8 }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: color,
          borderRadius: 1,
          boxShadow: pct > 0 ? `0 0 6px ${color}` : 'none',
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Actions row */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {task.userInput && isOwner && (
          <button
            className="btn btn-ghost"
            style={{ fontSize: 10, padding: '4px 10px' }}
            onClick={() => setShowInput(!showInput)}
          >
            {showInput ? 'YOPISH' : '✏️ MA\'LUMOT'}
          </button>
        )}
        <button
          className="btn btn-ghost"
          style={{ fontSize: 10, padding: '4px 10px' }}
          onClick={() => setShowReact(!showReact)}
        >
          {Object.values(reactions).join('') || '＋'} REAKSIYA
        </button>
        {completedSegs.length === segments && (
          <span style={{ fontSize: 10, color, fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>
            ✓ BAJARILDI
          </span>
        )}
      </div>

      {/* User input fields */}
      {showInput && task.inputFields && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {task.inputFields.map(field => (
            <div key={field}>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4, fontFamily: 'var(--font-mono)' }}>{field.toUpperCase()}</div>
              <input
                className={`inp ${userId === 'shavkatjon' ? 'inp-red' : ''}`}
                placeholder={field}
                value={userInputs[field] || ''}
                onChange={e => onInput(field, e.target.value)}
                readOnly={!isOwner}
              />
            </div>
          ))}
        </div>
      )}

      {/* Emoji reactions */}
      {showReact && (
        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {EMOJI_REACTIONS.map(emoji => (
            <button
              key={emoji}
              onClick={() => onReact(emoji)}
              style={{
                background: reactions[emoji] ? `${color}22` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${reactions[emoji] ? color + '66' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: 4,
                padding: '4px 8px',
                cursor: 'pointer',
                fontSize: 14,
                transition: 'all 0.15s',
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
