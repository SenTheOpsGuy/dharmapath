import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile, RitualCompletion, Achievement } from '../types';
import dayjs from 'dayjs';

interface UserState {
  profile: UserProfile | null;
  isOnboarded: boolean;

  // Actions
  setProfile: (profile: UserProfile) => void;
  updatePoints: (points: number) => void;
  updateStreak: () => void;
  addCompletion: (completion: RitualCompletion) => void;
  unlockAchievement: (achievement: Achievement) => void;
  setOnboarded: (value: boolean) => void;
  calculateLevel: () => number;
  getTodayCompletions: () => number;
  getWeeklyStats: () => { completions: number; points: number };
  getMonthlyStats: () => { completions: number; points: number };
}

const POINTS_PER_LEVEL = 500;

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_ritual',
    title: 'First Steps',
    description: 'Complete your first ritual',
    icon: '🎯',
    points_required: 0,
    ritual_count_required: 1,
  },
  {
    id: 'streak_7',
    title: '7-Day Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    points_required: 0,
    ritual_count_required: 7,
  },
  {
    id: 'streak_30',
    title: 'Monthly Devotee',
    description: 'Maintain a 30-day streak',
    icon: '🏆',
    points_required: 0,
    ritual_count_required: 30,
  },
  {
    id: 'points_500',
    title: 'Rising Star',
    description: 'Earn 500 Punya Points',
    icon: '⭐',
    points_required: 500,
  },
  {
    id: 'points_1000',
    title: 'Spiritual Seeker',
    description: 'Earn 1000 Punya Points',
    icon: '✨',
    points_required: 1000,
  },
  {
    id: 'points_5000',
    title: 'Enlightened One',
    description: 'Earn 5000 Punya Points',
    icon: '🌟',
    points_required: 5000,
  },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: null,
      isOnboarded: false,

      setProfile: (profile: UserProfile) => {
        set({ profile });
      },

      updatePoints: (points: number) => {
        const { profile } = get();
        if (!profile) return;

        const newPoints = profile.punya_points + points;
        const newLevel = Math.floor(newPoints / POINTS_PER_LEVEL) + 1;

        set({
          profile: {
            ...profile,
            punya_points: newPoints,
            level: newLevel,
          },
        });

        // Check for point-based achievements
        get().checkAchievements();
      },

      updateStreak: () => {
        const { profile } = get();
        if (!profile) return;

        const today = dayjs().format('YYYY-MM-DD');
        const lastCompleted = profile.streak.last_completed_date;

        if (lastCompleted === today) {
          // Already completed today, no streak update
          return;
        }

        const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
        let newStreak = profile.streak.current_streak;

        if (lastCompleted === yesterday) {
          // Continuing streak
          newStreak += 1;
        } else if (lastCompleted < yesterday) {
          // Streak broken, reset to 1
          newStreak = 1;
        }

        const newLongest = Math.max(newStreak, profile.streak.longest_streak);

        set({
          profile: {
            ...profile,
            streak: {
              current_streak: newStreak,
              longest_streak: newLongest,
              last_completed_date: today,
            },
          },
        });

        // Check for streak-based achievements
        get().checkAchievements();
      },

      addCompletion: (completion: RitualCompletion) => {
        const { profile } = get();
        if (!profile) return;

        set({
          profile: {
            ...profile,
            completions: [...profile.completions, completion],
          },
        });

        // Update points and streak
        get().updatePoints(completion.points_earned);
        get().updateStreak();
      },

      unlockAchievement: (achievement: Achievement) => {
        const { profile } = get();
        if (!profile) return;

        const alreadyUnlocked = profile.achievements.some(a => a.id === achievement.id);
        if (alreadyUnlocked) return;

        const unlockedAchievement = {
          ...achievement,
          earned_at: new Date().toISOString(),
        };

        set({
          profile: {
            ...profile,
            achievements: [...profile.achievements, unlockedAchievement],
          },
        });
      },

      setOnboarded: (value: boolean) => {
        set({ isOnboarded: value });
      },

      calculateLevel: () => {
        const { profile } = get();
        if (!profile) return 1;
        return Math.floor(profile.punya_points / POINTS_PER_LEVEL) + 1;
      },

      getTodayCompletions: () => {
        const { profile } = get();
        if (!profile) return 0;

        const today = dayjs().format('YYYY-MM-DD');
        return profile.completions.filter(c =>
          dayjs(c.completed_at).format('YYYY-MM-DD') === today
        ).length;
      },

      getWeeklyStats: () => {
        const { profile } = get();
        if (!profile) return { completions: 0, points: 0 };

        const weekAgo = dayjs().subtract(7, 'day');
        const weeklyCompletions = profile.completions.filter(c =>
          dayjs(c.completed_at).isAfter(weekAgo)
        );

        return {
          completions: weeklyCompletions.length,
          points: weeklyCompletions.reduce((sum, c) => sum + c.points_earned, 0),
        };
      },

      getMonthlyStats: () => {
        const { profile } = get();
        if (!profile) return { completions: 0, points: 0 };

        const monthAgo = dayjs().subtract(30, 'day');
        const monthlyCompletions = profile.completions.filter(c =>
          dayjs(c.completed_at).isAfter(monthAgo)
        );

        return {
          completions: monthlyCompletions.length,
          points: monthlyCompletions.reduce((sum, c) => sum + c.points_earned, 0),
        };
      },

      checkAchievements: () => {
        const { profile } = get();
        if (!profile) return;

        DEFAULT_ACHIEVEMENTS.forEach(achievement => {
          const alreadyUnlocked = profile.achievements.some(a => a.id === achievement.id);
          if (alreadyUnlocked) return;

          let shouldUnlock = false;

          // Check point-based achievements
          if (achievement.points_required && profile.punya_points >= achievement.points_required) {
            shouldUnlock = true;
          }

          // Check ritual count-based achievements
          if (achievement.ritual_count_required) {
            if (achievement.id.startsWith('streak_')) {
              if (profile.streak.current_streak >= achievement.ritual_count_required) {
                shouldUnlock = true;
              }
            } else if (profile.completions.length >= achievement.ritual_count_required) {
              shouldUnlock = true;
            }
          }

          if (shouldUnlock) {
            get().unlockAchievement(achievement);
          }
        });
      },
    }),
    {
      name: 'dharmapath-user',
    }
  )
);

// Listen for ritual completion events
if (typeof window !== 'undefined') {
  window.addEventListener('ritual-completed', ((event: CustomEvent<RitualCompletion>) => {
    const userStore = useUserStore.getState();
    userStore.addCompletion(event.detail);
  }) as EventListener);
}
