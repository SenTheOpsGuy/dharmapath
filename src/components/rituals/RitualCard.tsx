import { Link } from 'react-router-dom';
import Card, { CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { useRitualStats } from '../../hooks/useRitual';
import type { Ritual } from '../../types';
import { Clock, Target, Award } from 'lucide-react';

export interface RitualCardProps {
  ritual: Ritual;
}

export default function RitualCard({ ritual }: RitualCardProps) {
  const stats = useRitualStats(ritual.ritual_id);

  const difficultyColors = {
    beginner: 'success' as const,
    intermediate: 'warning' as const,
    advanced: 'danger' as const,
  };

  return (
    <Card hoverable variant="default" className="h-full flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="line-clamp-2">{ritual.title}</CardTitle>
          {ritual.difficulty && (
            <Badge
              variant={difficultyColors[ritual.difficulty]}
              size="sm"
              pill
            >
              {ritual.difficulty}
            </Badge>
          )}
        </div>
        <CardDescription className="line-clamp-2 mt-2">
          {ritual.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-grow">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>{ritual.duration || 30} minutes</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Target className="w-4 h-4" />
            <span>{ritual.steps.length} steps</span>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-gold">
            <Award className="w-4 h-4" />
            <span>{ritual.reward_points} Punya Points</span>
          </div>

          {stats.totalCompletions > 0 && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                Your Progress
              </p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Completed {stats.totalCompletions} time{stats.totalCompletions > 1 ? 's' : ''}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {stats.totalPoints} points earned
              </p>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Link to={`/ritual/${ritual.ritual_id}`} className="w-full">
          <Button variant="primary" fullWidth>
            {stats.totalCompletions > 0 ? 'Practice Again' : 'Begin Ritual'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
