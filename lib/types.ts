// lib/types.ts

export type UserId = 'muhammadyusuf' | 'shavkatjon';

export type BattleMode = 'mode10' | 'mode30';

export interface TaskMeta {
  id: string;
  label: string;
  description: string;
  isWeekly?: boolean; // weekly tasks (podcast, movie)
  userInput?: boolean; // requires user to fill in details
  inputFields?: string[]; // field names
}

export interface DayEntry {
  date: string; // YYYY-MM-DD
  completedSegments: number[]; // which segments are done (0-indexed)
  userInputs?: Record<string, string>; // for tasks with inputs
  reactions?: Record<string, string>; // emoji reactions
  totalSegments: number;
  dueDate: string; // YYYY-MM-DD deadline
}

export interface UserProgress {
  userId: UserId;
  currentStreak: number;
  longestStreak: number;
  totalXP: number; // instead of "ball" — called "Nur" (light/radiance)
  history: DayEntry[]; // per-day per-task records indexed by taskId
  taskHistory: Record<string, DayEntry[]>; // taskId -> days
  currentDay: number; // which day in the challenge (1-10 or 1-30)
  lastActiveDate: string | null;
  isAlive: boolean; // not reset to 0
  achievements: string[];
  personalTasks: PersonalTask[];
}

export interface PersonalTask {
  id: string;
  label: string;
  addedBy: UserId;
}

export interface AppState {
  registered: boolean;
  currentUser: UserId | null;
  battleMode: BattleMode;
  users: Record<UserId, UserProgress>;
  sharedTasks: TaskMeta[];
  personalTasks: Record<UserId, PersonalTask[]>;
  globalVersion: number;
}

export const USERS: Record<UserId, { name: string; color: string; glow: string; antiColor: string; antiGlow: string }> = {
  muhammadyusuf: {
    name: 'Muhammadyusuf',
    color: '#00FFFF',
    glow: '0 0 20px #00FFFF, 0 0 40px #00FFFF88, 0 0 80px #00FFFF44',
    antiColor: '#FF0055',
    antiGlow: '0 0 20px #FF0055, 0 0 40px #FF005588, 0 0 80px #FF005544',
  },
  shavkatjon: {
    name: 'Shavkatjon',
    color: '#FF0055',
    glow: '0 0 20px #FF0055, 0 0 40px #FF005588, 0 0 80px #FF005544',
    antiColor: '#00FFFF',
    antiGlow: '0 0 20px #00FFFF, 0 0 40px #00FFFF88, 0 0 80px #00FFFF44',
  },
};

export const DEFAULT_TASKS: TaskMeta[] = [
  {
    id: 'namoz',
    label: '5 Vaqt Namoz + Zikr',
    description: 'Barcha 5 vaqt namozni o\'qish va zikrlarni aytish',
    userInput: false,
  },
  {
    id: 'quran',
    label: 'Qur\'on yodlash',
    description: '5 ta oyat yodlash — sura va oyat raqamini yozing',
    userInput: true,
    inputFields: ['Sura nomi', 'Oyat raqamlari'],
  },
  {
    id: 'hadis',
    label: 'Hadis yodlash & Video',
    description: 'Bir hadis yodlab, tushuntirib video yuboring',
    userInput: true,
    inputFields: ['Hadis matni', 'Video link (ixtiyoriy)'],
  },
  {
    id: 'podcast',
    label: 'Podcast / Article',
    description: 'Saviyali podcast yoki maqola (haftada 1 kun)',
    isWeekly: true,
    userInput: true,
    inputFields: ['Sarlavha', 'Havola yoki tavsif'],
  },
  {
    id: 'kitob',
    label: 'Badiiy Kitob (10 bet)',
    description: 'Har kuni kamida 10 bet o\'qish',
    userInput: true,
    inputFields: ['Kitob nomi', 'Muallif', 'Sahifalar (masalan: 45-55)'],
  },
  {
    id: 'calisthenics',
    label: 'Calisthenics',
    description: 'Jismoniy mashq — calisthenics',
    userInput: false,
  },
  {
    id: 'sarhisob',
    label: 'Kun Sarhisobi (Video)',
    description: 'Video qo\'ng\'iroqda kun yakunini bayon qilish',
    userInput: true,
    inputFields: ['Video link yoki eslatma'],
  },
  {
    id: 'kino',
    label: 'Movie Time',
    description: 'Haftada 1 ta kino ko\'rish va reaksiya bildirish',
    isWeekly: true,
    userInput: true,
    inputFields: ['Kino nomi', 'Tavsif', 'Reaksiya'],
  },
];

export const EMOJI_REACTIONS = ['🔥', '💯', '👏', '⭐', '🚀', '💪', '🙌', '❤️', '🤩', '😤'];
