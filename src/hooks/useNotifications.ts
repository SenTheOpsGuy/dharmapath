import { useState, useEffect, useCallback } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import {
  requestNotificationPermission,
  showNotification,
  showRitualReminder,
  showCompletionNotification,
  showStreakNotification,
  showAchievementNotification,
  getNotificationStatus,
  isNotificationSupported,
} from '../utils/notifications';
import type { Ritual } from '../types';

/**
 * Custom hook for browser notifications
 */
export function useNotifications() {
  const { preferences, updatePreferences } = useSettingsStore();
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const status = getNotificationStatus();
    setSupported(status.supported);
    setPermission(status.permission);
  }, []);

  const requestPermission = useCallback(async () => {
    const result = await requestNotificationPermission();
    setPermission(result);

    if (result === 'granted' && !preferences.notifications_enabled) {
      updatePreferences({ notifications_enabled: true });
    }

    return result;
  }, [preferences.notifications_enabled, updatePreferences]);

  const showSimpleNotification = useCallback(
    (title: string, options?: NotificationOptions) => {
      if (!preferences.notifications_enabled) {
        console.log('Notifications are disabled');
        return null;
      }

      return showNotification(title, options);
    },
    [preferences.notifications_enabled]
  );

  const notifyRitual = useCallback(
    (ritual: Ritual) => {
      if (!preferences.notifications_enabled) return;
      showRitualReminder(ritual);
    },
    [preferences.notifications_enabled]
  );

  const notifyCompletion = useCallback(
    (ritual: Ritual, points: number) => {
      if (!preferences.notifications_enabled) return;
      showCompletionNotification(ritual, points);
    },
    [preferences.notifications_enabled]
  );

  const notifyStreak = useCallback(
    (streakDays: number) => {
      if (!preferences.notifications_enabled) return;
      showStreakNotification(streakDays);
    },
    [preferences.notifications_enabled]
  );

  const notifyAchievement = useCallback(
    (title: string, icon: string) => {
      if (!preferences.notifications_enabled) return;
      showAchievementNotification(title, icon);
    },
    [preferences.notifications_enabled]
  );

  const toggleNotifications = useCallback(() => {
    updatePreferences({
      notifications_enabled: !preferences.notifications_enabled,
    });
  }, [preferences.notifications_enabled, updatePreferences]);

  return {
    supported,
    permission,
    enabled: preferences.notifications_enabled,
    requestPermission,
    showNotification: showSimpleNotification,
    notifyRitual,
    notifyCompletion,
    notifyStreak,
    notifyAchievement,
    toggleNotifications,
  };
}

/**
 * Hook to schedule ritual notifications
 */
export function useRitualNotifications() {
  const { preferences } = useSettingsStore();
  const { notifyRitual, enabled } = useNotifications();

  const scheduleNotification = useCallback(
    (ritual: Ritual, time: Date) => {
      if (!enabled || !preferences.notifications_enabled) return null;

      const now = new Date();
      const delay = time.getTime() - now.getTime();

      if (delay < 0) return null; // Time has passed

      const timeoutId = window.setTimeout(() => {
        notifyRitual(ritual);
      }, delay);

      return timeoutId;
    },
    [enabled, preferences.notifications_enabled, notifyRitual]
  );

  const cancelNotification = useCallback((timeoutId: number) => {
    window.clearTimeout(timeoutId);
  }, []);

  return {
    scheduleNotification,
    cancelNotification,
  };
}

/**
 * Hook to check notification permission status and provide helper functions
 */
export function useNotificationPermission() {
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (isNotificationSupported()) {
      setPermission(Notification.permission);
    }
  }, []);

  const request = useCallback(async () => {
    const result = await requestNotificationPermission();
    setPermission(result);
    return result;
  }, []);

  return {
    permission,
    isGranted: permission === 'granted',
    isDenied: permission === 'denied',
    isDefault: permission === 'default',
    request,
  };
}
