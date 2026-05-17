'use client';
import { useEffect, useState } from 'react';
import { loadState, saveState } from '@/lib/storage';
import { AppState } from '@/lib/types';
import RegisterPage from '@/components/RegisterPage';
import DashboardPage from '@/components/DashboardPage';

export default function Home() {
  const [state, setState] = useState<AppState | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setState(loadState());
  }, []);

  const updateState = (newState: AppState) => {
    setState(newState);
    saveState(newState);
  };

  if (!mounted || !state) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="neon-cyan" style={{ fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.3em' }}>
          YUKLANMOQDA...
        </div>
      </div>
    );
  }

  if (!state.registered || !state.currentUser) {
    return <RegisterPage state={state} onUpdate={updateState} />;
  }

  return <DashboardPage state={state} onUpdate={updateState} />;
}
