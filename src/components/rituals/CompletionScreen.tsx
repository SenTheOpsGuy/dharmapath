import { HTMLAttributes, useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';
import { Award, TrendingUp, Flame, Share2 } from 'lucide-react';
import Button from '../ui/Button';
import Card, { CardContent } from '../ui/Card';
import type { Ritual } from '../../types';

export interface CompletionScreenProps extends HTMLAttributes<HTMLDivElement> {
  ritual: Ritual;
  pointsEarned: number;
  durationMinutes?: number;
  currentStreak?: number;
  onContinue?: () => void;
  onShare?: () => void;
}

export default function CompletionScreen({
  ritual,
  pointsEarned,
  durationMinutes,
  currentStreak = 0,
  onContinue,
  onShare,
  className,
  ...props
}: CompletionScreenProps) {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={clsx('relative min-h-screen flex items-center justify-center p-4', className)}
      {...props}
    >
      {/* Confetti effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              {['🎉', '✨', '🌟', '⭐', '🙏'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <Card variant="elevated" padding="lg" className="max-w-2xl w-full relative z-10">
        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center animate-pulse">
            <Award className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Completion message */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Ritual Complete! 🙏
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
            {ritual.completion_message}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {ritual.title}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Points earned */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-4 text-center border-2 border-gold">
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-gold mb-1">
              +{pointsEarned}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              Punya Points
            </div>
          </div>

          {/* Duration */}
          {durationMinutes && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 text-center border-2 border-blue-400">
              <div className="text-3xl mb-2">⏱️</div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {durationMinutes}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Minutes
              </div>
            </div>
          )}

          {/* Streak */}
          {currentStreak > 0 && (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-lg p-4 text-center border-2 border-orange-400">
              <div className="text-3xl mb-2">🔥</div>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                {currentStreak}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Day Streak
              </div>
            </div>
          )}
        </div>

        {/* Progress message */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-saffron flex-shrink-0 mt-0.5" />
            <div className="flex-grow">
              <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                Keep up the great work!
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Regular practice brings lasting transformation. Continue your spiritual journey with dedication.
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-3">
          <Link to="/profile" className="block w-full">
            <Button variant="primary" fullWidth size="lg">
              View Your Progress
            </Button>
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <Link to="/rituals" className="block">
              <Button variant="outline" fullWidth>
                More Rituals
              </Button>
            </Link>

            <Button
              variant="outline"
              fullWidth
              onClick={onShare}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>

          {onContinue && (
            <Button
              variant="ghost"
              fullWidth
              onClick={onContinue}
              className="text-gray-600 dark:text-gray-400"
            >
              Continue
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
