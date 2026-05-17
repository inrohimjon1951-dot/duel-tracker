'use client';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { uz } from 'date-fns/locale';
import { AppState, USERS } from '@/lib/types';

interface Props {
  state: AppState;
  onUpdate: (s: AppState) => void;
  activeTab: string;
  setActiveTab: (t: string) => void;
}

export default function Header({ state, onUpdate, activeTab, setActiveTab }: Props) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const dayNames = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  const monthNames = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

  const dayName = dayNames[now.getDay()];
  const dateStr = `${now.getDate()} ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  const timeStr = format(now, 'HH:mm:ss');

  const toggleMode = () => {
    const newMode = state.battleMode === 'mode10' ? 'mode30' : 'mode10';
    onUpdate({ ...state, battleMode: newMode });
  };

  const handleLogout = () => {
    onUpdate({ ...state, registered: false, currentUser: null });
  };

  return (
    <header style={{
      background: 'rgba(5,8,16,0.95)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0 16px',
    }}>
      {/* Top bar — date + clock */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 0',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        {/* Date */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-dim)' }}>
            {dayName}, {dateStr}
          </span>
        </div>

        {/* Clock */}
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 16,
          letterSpacing: '0.15em',
          color: 'var(--cyan)',
          textShadow: '0 0 12px #00FFFF88',
        }}>
          {timeStr}
        </div>

        {/* Mode badge */}
        <button
          onClick={toggleMode}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.2em',
            color: state.battleMode === 'mode10' ? 'var(--cyan)' : 'var(--red)',
            background: state.battleMode === 'mode10' ? 'rgba(0,255,255,0.08)' : 'rgba(255,0,85,0.08)',
            border: `1px solid ${state.battleMode === 'mode10' ? 'var(--cyan)' : 'var(--red)'}44`,
            borderRadius: 4,
            padding: '3px 10px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          title="Bellashuv turini o'zgartirish"
        >
          {state.battleMode === 'mode10' ? '10-KUN' : '30-KUN'} MODE
        </button>
      </div>

      {/* Nav tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 0' }}>
        {[
          { id: 'dashboard', label: 'DUEL' },
          { id: 'achievements', label: 'YUTUQLAR' },
          { id: 'tasks', label: 'TOPSHIRIQLAR' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 10,
              letterSpacing: '0.15em',
              padding: '5px 14px',
              borderRadius: 3,
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: activeTab === tab.id ? 'rgba(0,255,255,0.1)' : 'transparent',
              color: activeTab === tab.id ? 'var(--cyan)' : 'var(--text-dim)',
              borderBottom: activeTab === tab.id ? '2px solid var(--cyan)' : '2px solid transparent',
            }}
          >
            {tab.label}
          </button>
        ))}

        {/* Current user indicator */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {state.currentUser && (
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: USERS[state.currentUser].color,
              textShadow: `0 0 8px ${USERS[state.currentUser].color}88`,
            }}>
              ◉ {USERS[state.currentUser].name.toUpperCase()}
            </span>
          )}
          <button
            onClick={handleLogout}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--text-dim)',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 3,
              padding: '3px 8px',
              cursor: 'pointer',
            }}
          >
            CHIQISH
          </button>
        </div>
      </div>
    </header>
  );
}
