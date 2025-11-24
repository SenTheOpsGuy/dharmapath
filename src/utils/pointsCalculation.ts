import type { Ritual, RitualCompletion } from '../types';
import dayjs from 'dayjs';

/**
 * Calculate bonus points based on streak multiplier
 */
export function calculateStreakBonus(basePoints: number, streakDays: number): number {
  if (streakDays < 7) return 0;
  if (streakDays < 30) return Math.floor(basePoints * 0.1); // 10% bonus
  if (streakDays < 100) return Math.floor(basePoints * 0.25); // 25% bonus
  return Math.floor(basePoints * 0.5); // 50% bonus for 100+ day streak
}

/**
 * Calculate time bonus for completing ritual at optimal time
 */
export function calculateTimeBonus(
  ritual: Ritual,
  completionTime: Date
): number {
  if (ritual.trigger.type !== 'time') return 0;

  const targetTime = ritual.trigger.time;
  if (!targetTime) return 0;

  // For sunrise/sunset rituals, check if completed within 30 minutes of actual time
  if (targetTime === 'sunrise' || targetTime === 'sunset') {
    // This would need actual sunrise/sunset time from user's location
    // For now, give bonus if completed at reasonable hours
    const hour = completionTime.getHours();
    if (targetTime === 'sunrise' && hour >= 5 && hour <= 7) {
      return Math.floor(ritual.reward_points * 0.2); // 20% bonus
    }
    if (targetTime === 'sunset' && hour >= 17 && hour <= 19) {
      return Math.floor(ritual.reward_points * 0.2); // 20% bonus
    }
  }

  return 0;
}

/**
 * Calculate completion rate percentage
 */
export function calculateCompletionRate(
  totalCompletions: number,
  daysSinceStart: number
): number {
  if (daysSinceStart === 0) return 0;
  return Math.round((totalCompletions / daysSinceStart) * 100);
}

/**
 * Calculate level based on total points
 */
export function calculateLevel(totalPoints: number): number {
  const POINTS_PER_LEVEL = 500;
  return Math.floor(totalPoints / POINTS_PER_LEVEL) + 1;
}

/**
 * Calculate points needed for next level
 */
export function pointsToNextLevel(currentPoints: number): number {
  const POINTS_PER_LEVEL = 500;
  const currentLevel = calculateLevel(currentPoints);
  const nextLevelPoints = currentLevel * POINTS_PER_LEVEL;
  return nextLevelPoints - currentPoints;
}

/**
 * Calculate daily average points
 */
export function calculateDailyAverage(
  completions: RitualCompletion[],
  days: number = 7
): number {
  const cutoffDate = dayjs().subtract(days, 'day');
  const recentCompletions = completions.filter(c =>
    dayjs(c.completed_at).isAfter(cutoffDate)
  );

  const totalPoints = recentCompletions.reduce((sum, c) => sum + c.points_earned, 0);
  return Math.round(totalPoints / days);
}

/**
 * Get completion statistics by ritual
 */
export function getRitualStats(
  ritualId: string,
  completions: RitualCompletion[]
): {
  count: number;
  totalPoints: number;
  averageDuration: number;
  lastCompleted?: string;
} {
  const ritualCompletions = completions.filter(c => c.ritual_id === ritualId);

  const totalPoints = ritualCompletions.reduce((sum, c) => sum + c.points_earned, 0);
  const totalDuration = ritualCompletions.reduce(
    (sum, c) => sum + (c.duration_minutes || 0),
    0
  );
  const averageDuration = ritualCompletions.length > 0
    ? Math.round(totalDuration / ritualCompletions.length)
    : 0;

  const lastCompletion = ritualCompletions.sort((a, b) =>
    new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime()
  )[0];

  return {
    count: ritualCompletions.length,
    totalPoints,
    averageDuration,
    lastCompleted: lastCompletion?.completed_at,
  };
}

/**
 * Calculate weekly completion calendar
 */
export function getWeeklyCalendar(
  completions: RitualCompletion[]
): Array<{ date: string; count: number; points: number }> {
  const calendar = [];
  for (let i = 6; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const dayCompletions = completions.filter(c =>
      dayjs(c.completed_at).format('YYYY-MM-DD') === date
    );

    calendar.push({
      date,
      count: dayCompletions.length,
      points: dayCompletions.reduce((sum, c) => sum + c.points_earned, 0),
    });
  }
  return calendar;
}

/**
 * Get best streak from completion history
 */
export function calculateBestStreak(completions: RitualCompletion[]): number {
  if (completions.length === 0) return 0;

  const sortedCompletions = completions.sort((a, b) =>
    new Date(a.completed_at).getTime() - new Date(b.completed_at).getTime()
  );

  let bestStreak = 1;
  let currentStreak = 1;
  let lastDate = dayjs(sortedCompletions[0].completed_at).format('YYYY-MM-DD');

  for (let i = 1; i < sortedCompletions.length; i++) {
    const currentDate = dayjs(sortedCompletions[i].completed_at).format('YYYY-MM-DD');

    if (currentDate === lastDate) {
      // Same day, don't count
      continue;
    }

    const expectedDate = dayjs(lastDate).add(1, 'day').format('YYYY-MM-DD');

    if (currentDate === expectedDate) {
      // Consecutive day
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      // Streak broken
      currentStreak = 1;
    }

    lastDate = currentDate;
  }

  return bestStreak;
}
