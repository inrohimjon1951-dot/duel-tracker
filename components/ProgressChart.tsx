'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { UserProgress, UserId, USERS } from '@/lib/types';
import { format, parseISO } from 'date-fns';

interface Props {
  user: UserProgress;
  userId: UserId;
  segments: number;
  tasks: { id: string; label: string }[];
}

export default function ProgressChart({ user, userId, segments, tasks }: Props) {
  const color = USERS[userId].color;

  // Aggregate daily completion across all tasks
  const dateMap: Record<string, { total: number; done: number }> = {};

  for (const task of tasks) {
    const hist = user.taskHistory[task.id] || [];
    for (const entry of hist) {
      if (!dateMap[entry.date]) dateMap[entry.date] = { total: 0, done: 0 };
      dateMap[entry.date].total += segments;
      dateMap[entry.date].done += entry.completedSegments.length;
    }
  }

  const chartData = Object.entries(dateMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, { total, done }]) => ({
      date: format(parseISO(date), 'dd/MM'),
      rate: total > 0 ? Math.round((done / total) * 100) : 0,
    }));

  if (chartData.length === 0) {
    return (
      <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
          MA'LUMOT YO'Q — BUGUN BOSHLANG
        </span>
      </div>
    );
  }

  return (
    <div style={{ height: 100 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -32 }}>
          <XAxis
            dataKey="date"
            tick={{ fill: '#5a7090', fontSize: 9, fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: '#5a7090', fontSize: 9 }}
            axisLine={false}
            tickLine={false}
          />
          <ReferenceLine y={100} stroke={`${color}44`} strokeDasharray="3 3" />
          <Tooltip
            contentStyle={{
              background: 'var(--bg2)',
              border: `1px solid ${color}44`,
              borderRadius: 4,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text)',
            }}
            formatter={(val: number) => [`${val}%`, 'Bajarilish']}
            labelStyle={{ color: 'var(--text-dim)' }}
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, stroke: color, strokeWidth: 2, fill: 'var(--bg)' }}
            filter={`drop-shadow(0 0 4px ${color})`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
