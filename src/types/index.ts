// Core type definitions for DharmaPath application

export type TriggerType = 'time' | 'event' | 'manual';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Frequency = 'daily' | 'twice-daily' | 'weekly' | 'as-needed';

export interface RitualStep {
  step_number: number;
  title: string;
  description: string;
  duration?: number; // in minutes
  audio?: string;
  required: boolean;
}

export interface RitualAssets {
  audio?: string[];
  visual?: string;
  video?: string;
  ar?: boolean;
}

export interface RitualTrigger {
  type: TriggerType;
  time?: string; // ISO time format or 'sunrise'/'sunset'
  event?: string;
}

export interface Ritual {
  ritual_id: string;
  product_id: string;
  title: string;
  description: string;
  objective: string;
  trigger: RitualTrigger;
  steps: RitualStep[];
  assets: RitualAssets;
  reward_points: number;
  completion_message: string;
  notification_text: string;
  duration?: number; // in minutes
  difficulty?: Difficulty;
  frequency?: Frequency;
}

export interface Product {
  product_id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  ritual_ids: string[];
  points_value: number;
  difficulty?: Difficulty;
}

export interface RitualCompletion {
  ritual_id: string;
  completed_at: string; // ISO timestamp
  points_earned: number;
  duration_minutes?: number;
}

export interface Streak {
  current_streak: number;
  longest_streak: number;
  last_completed_date: string; // ISO date
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned_at?: string; // ISO timestamp
  points_required?: number;
  ritual_count_required?: number;
}

export interface UserProfile {
  user_id: string;
  name: string;
  email?: string;
  punya_points: number;
  level: number;
  streak: Streak;
  completions: RitualCompletion[];
  achievements: Achievement[];
  created_at: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  notifications_enabled: boolean;
  notification_times: string[]; // Array of time strings
  dark_mode: boolean;
  audio_enabled: boolean;
  location?: {
    latitude: number;
    longitude: number;
  };
  language: 'en' | 'hi' | 'sa'; // English, Hindi, Sanskrit
}

export interface NotificationConfig {
  id: string;
  ritual_id: string;
  time: string;
  enabled: boolean;
  message: string;
}

export interface MantraAudio {
  id: string;
  name: string;
  url: string;
  duration?: number; // in seconds
  language?: string;
  deity?: string;
}

export interface ActiveRitual {
  ritual_id: string;
  started_at: string;
  current_step: number;
  paused: boolean;
  completed_steps: number[];
}

export interface RitualStats {
  total_completions: number;
  total_points: number;
  favorite_ritual?: string;
  average_duration?: number;
  completion_rate?: number;
  daily_completions: Record<string, number>; // date -> count
  weekly_completions: Record<string, number>; // week -> count
  monthly_completions: Record<string, number>; // month -> count
}

// Store types
export interface RitualStore {
  rituals: Ritual[];
  activeRitual: ActiveRitual | null;
  completedRituals: RitualCompletion[];
  startRitual: (ritualId: string) => void;
  completeStep: (stepNumber: number) => void;
  pauseRitual: () => void;
  resumeRitual: () => void;
  completeRitual: () => void;
  cancelRitual: () => void;
}

export interface UserStore {
  profile: UserProfile | null;
  isOnboarded: boolean;
  setProfile: (profile: UserProfile) => void;
  updatePoints: (points: number) => void;
  updateStreak: () => void;
  addCompletion: (completion: RitualCompletion) => void;
  unlockAchievement: (achievement: Achievement) => void;
  setOnboarded: (value: boolean) => void;
}

export interface SettingsStore {
  preferences: UserPreferences;
  notifications: NotificationConfig[];
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  toggleNotification: (ritualId: string) => void;
  addNotification: (config: NotificationConfig) => void;
  removeNotification: (id: string) => void;
}

// Audio player types
export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isLoaded: boolean;
}

// Timer types
export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  timeRemaining: number; // in seconds
  totalTime: number;
}

// Calendar types
export interface CalendarDay {
  date: string;
  completions: number;
  points: number;
}

export interface SunTimes {
  sunrise: Date;
  sunset: Date;
  solar_noon: Date;
}
