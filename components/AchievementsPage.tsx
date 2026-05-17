'use client';
import { AppState, USERS, UserId } from '@/lib/types';

interface Props {
  state: AppState;
}

const BADGES = [
  { id: 'b1', label: 'Birinchi Qadam', icon: '🌅', desc: '1 kun bajardingiz', req: (xp: number, s: number, d: number) => d >= 1 },
  { id: 'b2', label: 'Uch Ketma-ket', icon: '⚡', desc: '3 kun streak', req: (xp: number, s: number) => s >= 3 },
  { id: 'b3', label: 'Bir Hafta', icon: '🌟', desc: '7 kun streak', req: (xp: number, s: number) => s >= 7 },
  { id: 'b4', label: 'Yarmi Ortda', icon: '🔥', desc: '5 kun to\'liq', req: (xp: number, s: number, d: number) => d >= 5 },
  { id: 'b5', label: 'O\'n Jangchi', icon: '🏆', desc: '10 kun to\'liq', req: (xp: number, s: number, d: number) => d >= 10 },
  { id: 'b6', label: '100 Nur', icon: '✦', desc: '100 Nur to\'plash', req: (xp: number) => xp >= 100 },
  { id: 'b7', label: '500 Nur', icon: '💫', desc: '500 Nur to\'plash', req: (xp: number) => xp >= 500 },
  { id: 'b8', label: 'Yarim Zafar', icon: '🎯', desc: '15 kun bajarildi', req: (xp: number, s: number, d: number) => d >= 15 },
  { id: 'b9', label: 'To\'liq Zafar', icon: '👑', desc: '30 kun to\'liq', req: (xp: number, s: number, d: number) => d >= 30 },
];

export default function AchievementsPage({ state }: Props) {
  const users: UserId[] = ['muhammadyusuf', 'shavkatjon'];
  const m = state.users.muhammadyusuf;
  const s = state.users.shavkatjon;
  const total = m.totalXP + s.totalXP;
  const mPct = total > 0 ? Math.round((m.totalXP / total) * 100) : 50;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '20px 16px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.25em', color: 'var(--text-dim)', marginBottom: 20 }}>
        YUTUQLAR — NUR TIZIMI ✦
      </div>

      {/* Head to head card */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '12px 0', flexWrap: 'wrap', gap: 16 }}>
          {users.map(uid => {
            const u = state.users[uid];
            const info = USERS[uid];
            return (
              <div key={uid} style={{ textAlign: 'center', flex: '1 1 120px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(10px, 2vw, 16px)', color: info.color, textShadow: info.glow, letterSpacing: '0.1em', marginBottom: 12 }}>
                  {info.name.toUpperCase()}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: 900, color: info.color, textShadow: info.glow, lineHeight: 1 }}>
                  {u.totalXP}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.25em', marginTop: 4 }}>NUR ✦</div>
                <div style={{ display: 'flex', gap: 12, marginTop: 14, justifyContent: 'center' }}>
                  {[['KUN', u.currentDay], ['STREAK', u.currentStreak], ['REKORD', u.longestStreak]].map(([label, val]) => (
                    <div key={label} style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: info.color }}>{val}</div>
                      <div style={{ fontSize: 8, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, letterSpacing: '0.2em',
              background: 'linear-gradient(180deg, var(--cyan), var(--red))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>VS</div>
            <div style={{ width: 1, height: 50, background: 'linear-gradient(180deg, var(--cyan), var(--red))', margin: '8px auto' }} />
          </div>
        </div>

        {/* Comparison bar */}
        {total > 0 && (
          <div style={{ marginTop: 12, padding: '0 8px' }}>
            <div style={{ height: 6, borderRadius: 3, overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${mPct}%`, background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)', transition: 'width 0.6s ease' }} />
              <div style={{ flex: 1, background: 'var(--red)', boxShadow: '0 0 8px var(--red)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
              <span style={{ color: 'var(--cyan)' }}>{mPct}%</span>
              <span style={{ color: 'var(--red)' }}>{100 - mPct}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Badges */}
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--text-dim)', marginBottom: 12 }}>
        NISHONLAR
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 10 }}>
        {BADGES.map(badge => {
          const mU = badge.req(m.totalXP, m.currentStreak, m.currentDay);
          const sU = badge.req(s.totalXP, s.currentStreak, s.currentDay);
          const any = mU || sU;
          return (
            <div key={badge.id} style={{
              background: any ? 'var(--bg2)' : 'var(--bg)',
              border: `1px solid ${any ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)'}`,
              borderRadius: 8, padding: '12px 10px', textAlign: 'center',
              opacity: any ? 1 : 0.35, transition: 'all 0.3s',
            }}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>{any ? badge.icon : '🔒'}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 9, color: 'var(--text)', letterSpacing: '0.08em', marginBottom: 3 }}>{badge.label}</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 8 }}>{badge.desc}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                {[['muhammadyusuf', mU, 'var(--cyan)'], ['shavkatjon', sU, 'var(--red)']].map(([uid, unlocked, col]) => (
                  <div key={uid as string} style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: unlocked ? col as string : 'rgba(255,255,255,0.1)',
                    boxShadow: unlocked ? `0 0 6px ${col}` : 'none',
                  }} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
