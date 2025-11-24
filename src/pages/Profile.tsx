import { Flame, Trophy, TrendingUp, Calendar } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { AchievementBadge } from '../components/ui/Badge';
import Progress from '../components/ui/Progress';
import { calculateLevel, pointsToNextLevel } from '../utils/pointsCalculation';

export default function Profile() {
  const { profile, getTodayCompletions, getWeeklyStats, getMonthlyStats } = useUserStore();

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600 dark:text-gray-400">
          Please complete onboarding to view your profile
        </p>
      </div>
    );
  }

  const weeklyStats = getWeeklyStats();
  const monthlyStats = getMonthlyStats();
  const todayCompletions = getTodayCompletions();
  const currentLevel = calculateLevel(profile.punya_points);
  const pointsNeeded = pointsToNextLevel(profile.punya_points);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Your Profile
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Punya Points</CardTitle>
              <Trophy className="w-6 h-6 text-gold" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gold">{profile.punya_points}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Level {currentLevel}
            </p>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Current Streak</CardTitle>
              <Flame className="w-6 h-6 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-500">{profile.streak.current_streak}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Best: {profile.streak.longest_streak}
            </p>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">This Week</CardTitle>
              <TrendingUp className="w-6 h-6 text-saffron" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-saffron">{weeklyStats.completions}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {weeklyStats.points} points
            </p>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Today</CardTitle>
              <Calendar className="w-6 h-6 text-spiritual-green" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-spiritual-green">{todayCompletions}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              rituals completed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card variant="elevated" padding="lg" className="mb-8">
        <CardHeader>
          <CardTitle>Level Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <Progress
            value={profile.punya_points % 500}
            max={500}
            showLabel
            label={`Level ${currentLevel} → Level ${currentLevel + 1}`}
          />
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            {pointsNeeded} more points to reach next level
          </p>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card variant="elevated" padding="lg">
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {profile.achievements.map((achievement) => (
              <AchievementBadge
                key={achievement.id}
                icon={achievement.icon}
                title={achievement.title}
                description={achievement.description}
                earned={true}
              />
            ))}
          </div>
          {profile.achievements.length === 0 && (
            <p className="text-center text-gray-600 dark:text-gray-400 py-8">
              Complete rituals to unlock achievements!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
