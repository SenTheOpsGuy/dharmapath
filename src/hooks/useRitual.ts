import { useRitualStore } from '../store/ritualStore';
import type { Ritual } from '../types';

/**
 * Custom hook for ritual management
 */
export function useRitual(ritualId?: string) {
  const {
    rituals,
    activeRitual,
    completedRituals,
    startRitual,
    completeStep,
    pauseRitual,
    resumeRitual,
    completeRitual,
    cancelRitual,
    getRitualById,
    getCompletionHistory,
  } = useRitualStore();

  const currentRitual = ritualId ? getRitualById(ritualId) : null;
  const isActive = activeRitual?.ritual_id === ritualId;
  const completions = ritualId ? getCompletionHistory(ritualId) : [];

  const start = () => {
    if (ritualId) {
      startRitual(ritualId);
    }
  };

  const complete = async () => {
    await completeRitual();
  };

  return {
    // Data
    ritual: currentRitual,
    rituals,
    activeRitual,
    completedRituals,
    isActive,
    completions,

    // Actions
    start,
    complete,
    completeStep,
    pause: pauseRitual,
    resume: resumeRitual,
    cancel: cancelRitual,
    getRitualById,
    getCompletionHistory,
  };
}

/**
 * Hook to get ritual statistics
 */
export function useRitualStats(ritualId: string) {
  const { getCompletionHistory } = useRitualStore();
  const completions = getCompletionHistory(ritualId);

  const totalCompletions = completions.length;
  const totalPoints = completions.reduce((sum, c) => sum + c.points_earned, 0);
  const totalDuration = completions.reduce(
    (sum, c) => sum + (c.duration_minutes || 0),
    0
  );
  const averageDuration = totalCompletions > 0 ? totalDuration / totalCompletions : 0;

  const lastCompletion = completions.length > 0
    ? completions[completions.length - 1]
    : null;

  return {
    totalCompletions,
    totalPoints,
    averageDuration,
    lastCompletion,
  };
}

/**
 * Hook to get all rituals with optional filtering
 */
export function useRituals(filter?: {
  difficulty?: string;
  category?: string;
}) {
  const { rituals } = useRitualStore();

  let filteredRituals = rituals;

  if (filter?.difficulty) {
    filteredRituals = filteredRituals.filter(
      r => r.difficulty === filter.difficulty
    );
  }

  return {
    rituals: filteredRituals,
    count: filteredRituals.length,
  };
}

/**
 * Hook to check if ritual is completable (all required steps done)
 */
export function useRitualCompletion(ritual: Ritual | null) {
  const { activeRitual } = useRitualStore();

  if (!ritual || !activeRitual || activeRitual.ritual_id !== ritual.ritual_id) {
    return {
      canComplete: false,
      progress: 0,
      completedCount: 0,
      totalRequired: 0,
    };
  }

  const requiredSteps = ritual.steps.filter(s => s.required);
  const completedRequired = requiredSteps.filter(s =>
    activeRitual.completed_steps.includes(s.step_number)
  );

  const canComplete = completedRequired.length === requiredSteps.length;
  const progress = requiredSteps.length > 0
    ? (completedRequired.length / requiredSteps.length) * 100
    : 0;

  return {
    canComplete,
    progress,
    completedCount: completedRequired.length,
    totalRequired: requiredSteps.length,
  };
}
