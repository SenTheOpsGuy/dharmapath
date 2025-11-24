import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Ritual, ActiveRitual, RitualCompletion } from '../types';
import ritualsData from '../data/rituals.json';

interface RitualState {
  rituals: Ritual[];
  activeRitual: ActiveRitual | null;
  completedRituals: RitualCompletion[];

  // Actions
  startRitual: (ritualId: string) => void;
  completeStep: (stepNumber: number) => void;
  pauseRitual: () => void;
  resumeRitual: () => void;
  completeRitual: () => Promise<void>;
  cancelRitual: () => void;
  getRitualById: (ritualId: string) => Ritual | undefined;
  getCompletionHistory: (ritualId?: string) => RitualCompletion[];
}

export const useRitualStore = create<RitualState>()(
  persist(
    (set, get) => ({
      rituals: ritualsData as Ritual[],
      activeRitual: null,
      completedRituals: [],

      startRitual: (ritualId: string) => {
        const ritual = get().rituals.find(r => r.ritual_id === ritualId);
        if (!ritual) {
          console.error('Ritual not found:', ritualId);
          return;
        }

        set({
          activeRitual: {
            ritual_id: ritualId,
            started_at: new Date().toISOString(),
            current_step: 0,
            paused: false,
            completed_steps: [],
          },
        });
      },

      completeStep: (stepNumber: number) => {
        const { activeRitual } = get();
        if (!activeRitual) return;

        const completedSteps = [...activeRitual.completed_steps];
        if (!completedSteps.includes(stepNumber)) {
          completedSteps.push(stepNumber);
        }

        set({
          activeRitual: {
            ...activeRitual,
            completed_steps: completedSteps,
            current_step: stepNumber + 1,
          },
        });
      },

      pauseRitual: () => {
        const { activeRitual } = get();
        if (!activeRitual) return;

        set({
          activeRitual: {
            ...activeRitual,
            paused: true,
          },
        });
      },

      resumeRitual: () => {
        const { activeRitual } = get();
        if (!activeRitual) return;

        set({
          activeRitual: {
            ...activeRitual,
            paused: false,
          },
        });
      },

      completeRitual: async () => {
        const { activeRitual, rituals, completedRituals } = get();
        if (!activeRitual) return;

        const ritual = rituals.find(r => r.ritual_id === activeRitual.ritual_id);
        if (!ritual) return;

        const startTime = new Date(activeRitual.started_at);
        const endTime = new Date();
        const durationMinutes = Math.round((endTime.getTime() - startTime.getTime()) / 60000);

        const completion: RitualCompletion = {
          ritual_id: activeRitual.ritual_id,
          completed_at: endTime.toISOString(),
          points_earned: ritual.reward_points,
          duration_minutes: durationMinutes,
        };

        set({
          completedRituals: [...completedRituals, completion],
          activeRitual: null,
        });

        // Trigger user store update via event
        window.dispatchEvent(
          new CustomEvent('ritual-completed', { detail: completion })
        );
      },

      cancelRitual: () => {
        set({ activeRitual: null });
      },

      getRitualById: (ritualId: string) => {
        return get().rituals.find(r => r.ritual_id === ritualId);
      },

      getCompletionHistory: (ritualId?: string) => {
        const { completedRituals } = get();
        if (ritualId) {
          return completedRituals.filter(c => c.ritual_id === ritualId);
        }
        return completedRituals;
      },
    }),
    {
      name: 'dharmapath-rituals',
    }
  )
);
