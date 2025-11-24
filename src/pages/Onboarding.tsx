import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { useNotificationPermission } from '../hooks/useNotifications';
import { getCurrentLocation } from '../utils/timeCalculations';
import { useSettingsStore } from '../store/settingsStore';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import type { UserProfile } from '../types';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const { setProfile, setOnboarded } = useUserStore();
  const { request: requestNotifications } = useNotificationPermission();
  const { updatePreferences, updateLocation } = useSettingsStore();

  const handleComplete = async () => {
    // Create user profile
    const profile: UserProfile = {
      user_id: `user_${Date.now()}`,
      name: name || 'Spiritual Seeker',
      punya_points: 0,
      level: 1,
      streak: {
        current_streak: 0,
        longest_streak: 0,
        last_completed_date: '',
      },
      completions: [],
      achievements: [],
      created_at: new Date().toISOString(),
      preferences: {
        notifications_enabled: true,
        notification_times: ['06:00', '18:00'],
        dark_mode: false,
        audio_enabled: true,
        language: 'en',
      },
    };

    setProfile(profile);
    setOnboarded(true);

    // Request notifications
    await requestNotifications();

    // Get location
    try {
      const location = await getCurrentLocation();
      updateLocation(location.latitude, location.longitude);
    } catch (error) {
      console.error('Location error:', error);
    }

    navigate('/');
  };

  const steps = [
    {
      title: 'Welcome to DharmaPath',
      content: (
        <div className="text-center">
          <div className="text-6xl mb-6">🕉️</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Begin Your Spiritual Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            DharmaPath helps you maintain daily spiritual practices and track your progress
          </p>
          <Button variant="primary" size="lg" onClick={() => setStep(1)}>
            Get Started
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      ),
    },
    {
      title: 'What is your name?',
      content: (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            What should we call you?
          </h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-saffron focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-6"
          />
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => setStep(2)}
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      ),
    },
    {
      title: 'Key Features',
      content: (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            What you can do with DharmaPath
          </h2>
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-saffron" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Practice 10 Sacred Rituals</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  From meditation to fire ceremonies, engage in authentic practices
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-saffron" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Earn Punya Points</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Track your spiritual merit and level up your practice
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-saffron" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Build Streaks</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Maintain daily practice and unlock achievements
                </p>
              </div>
            </div>
          </div>
          <Button variant="primary" size="lg" fullWidth onClick={handleComplete}>
            Start My Journey
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/10 dark:to-yellow-900/10">
      <Card variant="elevated" padding="lg" className="max-w-2xl w-full">
        <CardContent>
          {steps[step].content}
        </CardContent>

        {/* Progress indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === step
                  ? 'w-8 bg-saffron'
                  : index < step
                  ? 'w-2 bg-saffron/50'
                  : 'w-2 bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
