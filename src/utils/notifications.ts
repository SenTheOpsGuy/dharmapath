import type { Ritual, NotificationConfig } from '../types';

/**
 * Request notification permission from the browser
 */
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission;
  }

  return Notification.permission;
}

/**
 * Show a browser notification
 */
export function showNotification(
  title: string,
  options?: NotificationOptions
): Notification | null {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    console.warn('Notifications not available or not permitted');
    return null;
  }

  try {
    const notification = new Notification(title, {
      icon: '/icons/dharmapath-icon.png',
      badge: '/icons/badge-icon.png',
      vibrate: [200, 100, 200],
      ...options,
    });

    return notification;
  } catch (error) {
    console.error('Error showing notification:', error);
    return null;
  }
}

/**
 * Show ritual reminder notification
 */
export function showRitualReminder(ritual: Ritual): void {
  showNotification(ritual.title, {
    body: ritual.notification_text,
    icon: '/icons/om-icon.png',
    tag: `ritual-${ritual.ritual_id}`,
    requireInteraction: false,
    data: {
      ritual_id: ritual.ritual_id,
      url: `/ritual/${ritual.ritual_id}`,
    },
  });
}

/**
 * Show ritual completion notification
 */
export function showCompletionNotification(
  ritual: Ritual,
  pointsEarned: number
): void {
  showNotification('🎉 Ritual Completed!', {
    body: `${ritual.title} - You earned ${pointsEarned} Punya Points!`,
    icon: '/icons/celebration-icon.png',
    tag: `completion-${ritual.ritual_id}`,
    data: {
      ritual_id: ritual.ritual_id,
      points: pointsEarned,
    },
  });
}

/**
 * Show streak milestone notification
 */
export function showStreakNotification(streakDays: number): void {
  const milestones = [7, 30, 50, 100, 365];

  if (milestones.includes(streakDays)) {
    showNotification(`🔥 ${streakDays}-Day Streak!`, {
      body: `Incredible dedication! You've maintained a ${streakDays}-day practice streak!`,
      icon: '/icons/fire-icon.png',
      tag: `streak-${streakDays}`,
      requireInteraction: true,
    });
  }
}

/**
 * Show achievement unlocked notification
 */
export function showAchievementNotification(
  achievementTitle: string,
  achievementIcon: string
): void {
  showNotification('🏆 Achievement Unlocked!', {
    body: `${achievementIcon} ${achievementTitle}`,
    icon: '/icons/trophy-icon.png',
    tag: `achievement-${achievementTitle}`,
    requireInteraction: true,
  });
}

/**
 * Schedule a notification for a specific time
 */
export function scheduleNotification(
  ritual: Ritual,
  time: Date
): number | null {
  const now = new Date();
  const delay = time.getTime() - now.getTime();

  if (delay < 0) {
    // Time has passed, don't schedule
    return null;
  }

  const timeoutId = window.setTimeout(() => {
    showRitualReminder(ritual);
  }, delay);

  return timeoutId;
}

/**
 * Cancel a scheduled notification
 */
export function cancelScheduledNotification(timeoutId: number): void {
  window.clearTimeout(timeoutId);
}

/**
 * Check if notifications are supported
 */
export function isNotificationSupported(): boolean {
  return 'Notification' in window;
}

/**
 * Get notification permission status
 */
export function getNotificationStatus(): {
  supported: boolean;
  permission: NotificationPermission;
} {
  return {
    supported: isNotificationSupported(),
    permission: isNotificationSupported() ? Notification.permission : 'denied',
  };
}

/**
 * Initialize notification listeners
 */
export function initNotificationListeners(): void {
  if (!isNotificationSupported()) return;

  // Listen for notification clicks
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data.type === 'NOTIFICATION_CLICK') {
        const { url } = event.data;
        if (url) {
          window.location.href = url;
        }
      }
    });
  }
}

/**
 * Create notification configurations from rituals
 */
export function createNotificationConfigs(
  rituals: Ritual[]
): NotificationConfig[] {
  return rituals
    .filter(r => r.trigger.type === 'time' && r.trigger.time)
    .map(r => ({
      id: `notif-${r.ritual_id}`,
      ritual_id: r.ritual_id,
      time: r.trigger.time!,
      enabled: true,
      message: r.notification_text,
    }));
}

/**
 * Check if it's time to show notification (within 5 minute window)
 */
export function shouldShowNotification(
  scheduledTime: string,
  currentTime: Date = new Date()
): boolean {
  const [hours, minutes] = scheduledTime.split(':').map(Number);
  const scheduled = new Date(currentTime);
  scheduled.setHours(hours, minutes, 0, 0);

  const diff = Math.abs(currentTime.getTime() - scheduled.getTime());
  const fiveMinutes = 5 * 60 * 1000;

  return diff <= fiveMinutes;
}
