'use client';
import { useState } from 'react';
import { AppState } from '@/lib/types';
import Header from './Header';
import UserColumn from './UserColumn';
import AchievementsPage from './AchievementsPage';
import TasksPanel from './TasksPanel';

interface Props {
  state: AppState;
  onUpdate: (s: AppState) => void;
}

export default function DashboardPage({ state, onUpdate }: Props) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header state={state} onUpdate={onUpdate} activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === 'dashboard' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'row', minHeight: 0 }}>
          <div style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
            <UserColumn userId="muhammadyusuf" state={state} onUpdate={onUpdate} />
          </div>
          <div style={{ width: 2, background: 'linear-gradient(to bottom, var(--cyan), transparent 30%, transparent 70%, var(--red))', flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
            <UserColumn userId="shavkatjon" state={state} onUpdate={onUpdate} />
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <AchievementsPage state={state} />
        </div>
      )}

      {activeTab === 'tasks' && (
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <TasksPanel state={state} onUpdate={onUpdate} />
        </div>
      )}

      <div style={{ height: 2, background: 'linear-gradient(90deg, var(--cyan), transparent 40%, transparent 60%, var(--red))', flexShrink: 0 }} />
    </div>
  );
}
