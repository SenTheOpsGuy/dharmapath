import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserPreferences, NotificationConfig } from '../types';

interface SettingsState {
  preferences: UserPreferences;
  notifications: NotificationConfig[];

  // Actions
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  toggleNotification: (ritualId: string) => void;
  addNotification: (config: NotificationConfig) => void;
  removeNotification: (id: string) => void;
  toggleDarkMode: () => void;
  toggleAudio: () => void;
  updateLocation: (latitude: number, longitude: number) => void;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  notifications_enabled: true,
  notification_times: ['06:00', '18:00'], // Sunrise and sunset defaults
  dark_mode: false,
  audio_enabled: true,
  language: 'en',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      preferences: DEFAULT_PREFERENCES,
      notifications: [],

      updatePreferences: (newPreferences: Partial<UserPreferences>) => {
        const { preferences } = get();
        set({
          preferences: {
            ...preferences,
            ...newPreferences,
          },
        });

        // Apply dark mode to document if changed
        if (newPreferences.dark_mode !== undefined) {
          if (newPreferences.dark_mode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      },

      toggleNotification: (ritualId: string) => {
        const { notifications } = get();
        const notification = notifications.find(n => n.ritual_id === ritualId);

        if (notification) {
          set({
            notifications: notifications.map(n =>
              n.ritual_id === ritualId ? { ...n, enabled: !n.enabled } : n
            ),
          });
        }
      },

      addNotification: (config: NotificationConfig) => {
        const { notifications } = get();

        // Check if notification already exists
        const exists = notifications.some(n => n.id === config.id);
        if (exists) {
          // Update existing
          set({
            notifications: notifications.map(n =>
              n.id === config.id ? config : n
            ),
          });
        } else {
          // Add new
          set({
            notifications: [...notifications, config],
          });
        }
      },

      removeNotification: (id: string) => {
        const { notifications } = get();
        set({
          notifications: notifications.filter(n => n.id !== id),
        });
      },

      toggleDarkMode: () => {
        const { preferences } = get();
        const newDarkMode = !preferences.dark_mode;

        set({
          preferences: {
            ...preferences,
            dark_mode: newDarkMode,
          },
        });

        // Apply to document
        if (newDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      toggleAudio: () => {
        const { preferences } = get();
        set({
          preferences: {
            ...preferences,
            audio_enabled: !preferences.audio_enabled,
          },
        });
      },

      updateLocation: (latitude: number, longitude: number) => {
        const { preferences } = get();
        set({
          preferences: {
            ...preferences,
            location: { latitude, longitude },
          },
        });
      },
    }),
    {
      name: 'dharmapath-settings',
    }
  )
);

// Initialize dark mode on load
if (typeof window !== 'undefined') {
  const storedSettings = localStorage.getItem('dharmapath-settings');
  if (storedSettings) {
    try {
      const parsed = JSON.parse(storedSettings);
      if (parsed.state?.preferences?.dark_mode) {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {
      console.error('Error loading dark mode preference:', e);
    }
  }
}
