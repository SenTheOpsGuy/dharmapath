import { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTimer, type UseTimerOptions } from '../../hooks/useTimer';
import Button from '../ui/Button';
import { CircularProgress } from '../ui/Progress';

export interface RitualTimerProps extends HTMLAttributes<HTMLDivElement> {
  durationMinutes: number;
  onComplete?: () => void;
  autoStart?: boolean;
}

export default function RitualTimer({
  durationMinutes,
  onComplete,
  autoStart = false,
  className,
  ...props
}: RitualTimerProps) {
  const durationSeconds = durationMinutes * 60;

  const timerOptions: UseTimerOptions = {
    initialTime: durationSeconds,
    onComplete,
    autoStart,
  };

  const {
    timeRemaining,
    isRunning,
    isPaused,
    progress,
    start,
    pause,
    resume,
    reset,
    formatTime,
  } = useTimer(timerOptions);

  const handleToggle = () => {
    if (!isRunning && !isPaused) {
      start();
    } else if (isRunning) {
      pause();
    } else if (isPaused) {
      resume();
    }
  };

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div
      className={clsx('flex flex-col items-center gap-6', className)}
      {...props}
    >
      {/* Circular progress timer */}
      <div className="relative">
        <CircularProgress
          value={progress}
          size={200}
          strokeWidth={12}
          variant="default"
          showLabel={false}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold text-gray-900 dark:text-white tabular-nums">
            {String(minutes).padStart(2, '0')}
            <span className="animate-pulse">:</span>
            {String(seconds).padStart(2, '0')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isRunning ? 'In Progress' : isPaused ? 'Paused' : 'Ready'}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={handleToggle}
          className="w-32"
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5 mr-2" />
              {isPaused ? 'Resume' : 'Start'}
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={reset}
          disabled={!isRunning && !isPaused}
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      {/* Additional info */}
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Total duration: {durationMinutes} minutes
        </p>
        {progress > 0 && (
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {Math.round(progress)}% complete
          </p>
        )}
      </div>
    </div>
  );
}
