import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { useRitual, useRitualCompletion } from '../hooks/useRitual';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import RitualStepper from '../components/rituals/RitualStepper';
import AudioPlayer from '../components/rituals/AudioPlayer';
import RitualTimer from '../components/rituals/RitualTimer';
import CompletionScreen from '../components/rituals/CompletionScreen';
import { useUserStore } from '../store/userStore';

export default function RitualDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { ritual, isActive, start, complete, completeStep, activeRitual } = useRitual(id);
  const { canComplete, progress } = useRitualCompletion(ritual);
  const { profile } = useUserStore();
  const [showCompletion, setShowCompletion] = useState(false);

  const handleStartRitual = () => {
    start();
  };

  const handleCompleteRitual = async () => {
    await complete();
    setShowCompletion(true);
  };

  const handleStepClick = (stepNumber: number) => {
    if (isActive) {
      completeStep(stepNumber);
    }
  };

  if (!ritual) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600 dark:text-gray-400">Ritual not found</p>
      </div>
    );
  }

  if (showCompletion) {
    return (
      <CompletionScreen
        ritual={ritual}
        pointsEarned={ritual.reward_points}
        currentStreak={profile?.streak.current_streak}
        onContinue={() => {
          setShowCompletion(false);
          navigate('/rituals');
        }}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          <Card variant="elevated" padding="lg">
            <CardHeader>
              <CardTitle className="text-3xl">{ritual.title}</CardTitle>
              <CardDescription className="text-base mt-2">
                {ritual.description}
              </CardDescription>

              <div className="flex flex-wrap gap-2 mt-4">
                {ritual.difficulty && (
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium">
                    {ritual.difficulty}
                  </span>
                )}
                {ritual.duration && (
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                    {ritual.duration} min
                  </span>
                )}
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-sm font-medium">
                  {ritual.reward_points} points
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Objective</h3>
                <p className="text-gray-600 dark:text-gray-400">{ritual.objective}</p>
              </div>

              {!isActive ? (
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleStartRitual}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Begin Ritual
                </Button>
              ) : (
                <div className="space-y-6">
                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border-2 border-saffron">
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Progress: {Math.round(progress)}%
                    </p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-saffron h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <RitualStepper
                    steps={ritual.steps}
                    currentStep={activeRitual?.current_step || 0}
                    completedSteps={activeRitual?.completed_steps || []}
                    onStepClick={handleStepClick}
                  />

                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleCompleteRitual}
                    disabled={!canComplete}
                  >
                    Complete Ritual
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timer */}
          {ritual.duration && isActive && (
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle className="text-lg">Timer</CardTitle>
              </CardHeader>
              <CardContent>
                <RitualTimer
                  durationMinutes={ritual.duration}
                  autoStart={false}
                />
              </CardContent>
            </Card>
          )}

          {/* Audio Player */}
          {ritual.assets.audio && ritual.assets.audio.length > 0 && (
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle className="text-lg">Audio Guidance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ritual.assets.audio.map((audioId) => (
                  <AudioPlayer
                    key={audioId}
                    mantraId={audioId}
                    showWaveform={false}
                  />
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
