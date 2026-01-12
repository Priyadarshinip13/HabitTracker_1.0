
export type Frequency = 'daily' | 'weekly';

export interface HabitLog {
  date: string; // ISO format YYYY-MM-DD
  completed: boolean;
}

export interface Habit {
  id: string;
  name: string;
  description: string;
  frequency: Frequency;
  createdAt: string;
  logs: HabitLog[];
  color: string; // Tailwind color class
  icon: string; // Emoji or simple string icon
}

export interface AIInsight {
  id: string;
  text: string;
  type: 'motivational' | 'warning' | 'analytical' | 'witty';
  timestamp: string;
}

export interface AppState {
  habits: Habit[];
  insights: AIInsight[];
  silentMode: boolean;
}
