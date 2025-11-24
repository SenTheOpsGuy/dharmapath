import { HTMLAttributes, useEffect } from 'react';
import { clsx } from 'clsx';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../hooks/useAudio';
import Button from '../ui/Button';
import Progress from '../ui/Progress';

export interface AudioPlayerProps extends HTMLAttributes<HTMLDivElement> {
  mantraId: string;
  autoPlay?: boolean;
  showWaveform?: boolean;
}

export default function AudioPlayer({
  mantraId,
  autoPlay = false,
  showWaveform = false,
  className,
  ...props
}: AudioPlayerProps) {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    currentTrack,
    play,
    pause,
    toggle,
    setVolume,
    seek,
    isEnabled,
  } = useAudio();

  useEffect(() => {
    if (autoPlay && isEnabled && mantraId) {
      play(mantraId);
    }
  }, [autoPlay, isEnabled, mantraId, play]);

  const handleToggle = () => {
    if (!currentTrack || currentTrack.id !== mantraId) {
      play(mantraId);
    } else {
      toggle();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isThisTrackPlaying = isPlaying && currentTrack?.id === mantraId;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!isEnabled) {
    return (
      <div className={clsx('p-4 bg-gray-100 dark:bg-gray-800 rounded-lg', className)} {...props}>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          Audio is disabled in settings
        </p>
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg p-4 border-2 border-saffron/20',
        className
      )}
      {...props}
    >
      {/* Track info */}
      {currentTrack && currentTrack.id === mantraId && (
        <div className="mb-3">
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
            {currentTrack.name}
          </h4>
          {currentTrack.deity && (
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Deity: {currentTrack.deity}
            </p>
          )}
        </div>
      )}

      {/* Progress bar */}
      <div className="mb-3">
        <input
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-saffron"
        />
        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button
          variant={isThisTrackPlaying ? 'secondary' : 'primary'}
          size="md"
          onClick={handleToggle}
          className="flex-shrink-0"
        >
          {isThisTrackPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5" />
          )}
        </Button>

        {/* Volume control */}
        <div className="flex items-center gap-2 flex-grow">
          {volume === 0 ? (
            <VolumeX className="w-4 h-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
          ) : (
            <Volume2 className="w-4 h-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
          )}
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-saffron"
          />
        </div>
      </div>

      {/* Waveform visualization placeholder */}
      {showWaveform && isThisTrackPlaying && (
        <div className="mt-4 flex items-end justify-center gap-1 h-16">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-saffron rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 100}%`,
                animationDelay: `${i * 50}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
