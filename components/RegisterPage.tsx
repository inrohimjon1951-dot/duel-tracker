'use client';
import { useState } from 'react';
import { AppState, UserId } from '@/lib/types';
import { saveState } from '@/lib/storage';

interface Props {
  state: AppState;
  onUpdate: (s: AppState) => void;
}

export default function RegisterPage({ state, onUpdate }: Props) {
  const [selected, setSelected] = useState<UserId | null>(null);
  const [mode, setMode] = useState<'mode10' | 'mode30'>('mode10');
  const [step, setStep] = useState(1);

  const handleRegister = () => {
    if (!selected) return;
    const newState: AppState = {
      ...state,
      registered: true,
      currentUser: selected,
      battleMode: mode,
    };
    onUpdate(newState);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Title */}
      <div className="text-center mb-10 animate-fadeIn">
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(24px, 5vw, 48px)',
          letterSpacing: '0.2em',
          fontWeight: 900,
        }}>
          <span className="neon-cyan">DUEL</span>
          <span style={{ color: 'var(--text-dim)', margin: '0 12px', fontSize: '0.5em' }}>⚡</span>
          <span className="neon-red">ARENA</span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: 12, letterSpacing: '0.3em', marginTop: 8 }}>
          RO'YXATDAN O'TISH — FAQAT BIR MARTA
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: 40, background: 'linear-gradient(to bottom, transparent, var(--cyan), transparent)', margin: '0 auto 24px' }} />

      {step === 1 && (
        <div className="animate-fadeIn" style={{ width: '100%', maxWidth: 480 }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: 11, letterSpacing: '0.25em', textAlign: 'center', marginBottom: 20 }}>
            KIMLIGINGIZNI TANLANG
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            {/* Muhammadyusuf */}
            <button
              onClick={() => setSelected('muhammadyusuf')}
              style={{
                flex: 1,
                background: selected === 'muhammadyusuf' ? 'rgba(0,255,255,0.08)' : 'var(--bg2)',
                border: `2px solid ${selected === 'muhammadyusuf' ? 'var(--cyan)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 8,
                padding: '24px 16px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: selected === 'muhammadyusuf' ? 'var(--cyan-glow)' : 'none',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 14,
                letterSpacing: '0.1em',
                color: 'var(--cyan)',
                textShadow: selected === 'muhammadyusuf' ? 'var(--cyan-glow)' : 'none',
                marginBottom: 8,
              }}>
                MUHAMMADYUSUF
              </div>
              <div style={{ width: 40, height: 2, background: 'var(--cyan)', margin: '8px auto', opacity: selected === 'muhammadyusuf' ? 1 : 0.3 }} />
              <div style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>CYAN WARRIOR</div>
            </button>

            {/* Shavkatjon */}
            <button
              onClick={() => setSelected('shavkatjon')}
              style={{
                flex: 1,
                background: selected === 'shavkatjon' ? 'rgba(255,0,85,0.08)' : 'var(--bg2)',
                border: `2px solid ${selected === 'shavkatjon' ? 'var(--red)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 8,
                padding: '24px 16px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: selected === 'shavkatjon' ? 'var(--red-glow)' : 'none',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 14,
                letterSpacing: '0.1em',
                color: 'var(--red)',
                textShadow: selected === 'shavkatjon' ? 'var(--red-glow)' : 'none',
                marginBottom: 8,
              }}>
                SHAVKATJON
              </div>
              <div style={{ width: 40, height: 2, background: 'var(--red)', margin: '8px auto', opacity: selected === 'shavkatjon' ? 1 : 0.3 }} />
              <div style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>RED PHANTOM</div>
            </button>
          </div>

          <button
            className="btn btn-ghost"
            onClick={() => selected && setStep(2)}
            style={{ width: '100%', marginTop: 24, opacity: selected ? 1 : 0.4 }}
            disabled={!selected}
          >
            DAVOM ETISH →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadeIn" style={{ width: '100%', maxWidth: 480 }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: 11, letterSpacing: '0.25em', textAlign: 'center', marginBottom: 20 }}>
            BELLASHUV TURINI TANLANG
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            <button
              onClick={() => setMode('mode10')}
              style={{
                flex: 1,
                background: mode === 'mode10' ? 'rgba(0,255,255,0.08)' : 'var(--bg2)',
                border: `2px solid ${mode === 'mode10' ? 'var(--cyan)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 8,
                padding: '20px 16px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--cyan)', fontWeight: 900 }}>10</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>KUN MODE</div>
              <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 8, lineHeight: 1.4 }}>1 kun o'tkazib yuborsa — 0 ga tushadi</div>
            </button>

            <button
              onClick={() => setMode('mode30')}
              style={{
                flex: 1,
                background: mode === 'mode30' ? 'rgba(255,0,85,0.08)' : 'var(--bg2)',
                border: `2px solid ${mode === 'mode30' ? 'var(--red)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 8,
                padding: '20px 16px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--red)', fontWeight: 900 }}>30</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}>KUN MODE</div>
              <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 8, lineHeight: 1.4 }}>2 kun ketma-ket o'tkazsa — 0 ga tushadi</div>
            </button>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button className="btn btn-ghost" onClick={() => setStep(1)} style={{ flex: 1 }}>← ORQAGA</button>
            <button className="btn btn-cyan" onClick={handleRegister} style={{ flex: 2 }}>
              BOSHLASH ⚡
            </button>
          </div>
        </div>
      )}

      {/* Bottom decoration */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, var(--cyan), var(--red), transparent)' }} />
    </div>
  );
}
