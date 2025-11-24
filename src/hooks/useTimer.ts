import { useState, useEffect, useRef, useCallback } from 'react';

export interface UseTimerOptions {
  initialTime?: number; // in seconds
  onComplete?: () => void;
  onTick?: (timeRemaining: number) => void;
  autoStart?: boolean;
}

/**
 * Custom hook for countdown timer
 */
export function useTimer(options: UseTimerOptions = {}) {
  const {
    initialTime = 0,
    onComplete,
    onTick,
    autoStart = false,
  } = options;

  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const pauseTimeRef = useRef<number>(0);

  const start = useCallback(() => {
    setIsRunning(true);
    setIsPaused(false);
    startTimeRef.current = Date.now();
  }, []);

  const pause = useCallback(() => {
    setIsPaused(true);
    setIsRunning(false);
    pauseTimeRef.current = Date.now();
  }, []);

  const resume = useCallback(() => {
    setIsPaused(false);
    setIsRunning(true);
    const pausedDuration = Date.now() - pauseTimeRef.current;
    startTimeRef.current += pausedDuration;
  }, []);

  const stop = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeRemaining(initialTime);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [initialTime]);

  const reset = useCallback(() => {
    stop();
    setTimeRemaining(initialTime);
  }, [stop, initialTime]);

  const setTime = useCallback((seconds: number) => {
    setTimeRemaining(seconds);
  }, []);

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = window.setInterval(() => {
        setTimeRemaining((prev) => {
          const newTime = prev - 1;

          if (newTime <= 0) {
            setIsRunning(false);
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            onComplete?.();
            return 0;
          }

          onTick?.(newTime);
          return newTime;
        });
      }, 1000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isRunning, isPaused, onComplete, onTick]);

  const formatTime = useCallback((seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    return `${minutes.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  }, []);

  const progress = initialTime > 0 ? ((initialTime - timeRemaining) / initialTime) * 100 : 0;

  return {
    timeRemaining,
    isRunning,
    isPaused,
    progress,
    start,
    pause,
    resume,
    stop,
    reset,
    setTime,
    formatTime: (seconds?: number) => formatTime(seconds ?? timeRemaining),
  };
}

/**
 * Hook for stopwatch (counting up)
 */
export function useStopwatch(options: { onTick?: (time: number) => void } = {}) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const start = useCallback(() => {
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime * 1000;
  }, [elapsedTime]);

  const pause = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setElapsedTime(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        const newTime = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setElapsedTime(newTime);
        options.onTick?.(newTime);
      }, 1000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isRunning, options]);

  const formatTime = useCallback((seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    return `${minutes.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  }, []);

  return {
    elapsedTime,
    isRunning,
    start,
    pause,
    reset,
    formatTime: (seconds?: number) => formatTime(seconds ?? elapsedTime),
  };
}
