import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, TrendingUp } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { useUserStore } from '../store/userStore';

export default function Landing() {
  const { profile, isOnboarded } = useUserStore();

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-saffron" />,
      title: '10 Sacred Rituals',
      description: 'From Japa meditation to Agnihotra fire ceremony, practice authentic spiritual rituals.',
    },
    {
      icon: <Target className="w-8 h-8 text-saffron" />,
      title: 'Earn Punya Points',
      description: 'Track your spiritual progress and earn points for each ritual completion.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-saffron" />,
      title: 'Build Streaks',
      description: 'Maintain daily practice streaks and unlock achievements along your journey.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-orange-900/10 dark:via-yellow-900/10 dark:to-gray-900">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6 animate-bounce">🕉️</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
              Walk the Path of Dharma
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Your daily companion for spiritual rituals, meditation, and ancient wisdom practices
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isOnboarded ? (
                <Link to="/onboarding">
                  <Button variant="primary" size="lg" className="min-w-[200px]">
                    Begin Your Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : (
                <Link to="/rituals">
                  <Button variant="primary" size="lg" className="min-w-[200px]">
                    Start Practice
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              )}

              <Link to="/products">
                <Button variant="outline" size="lg" className="min-w-[200px]">
                  Explore Products
                </Button>
              </Link>
            </div>

            {profile && (
              <div className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 rounded-full shadow-lg">
                <span className="text-2xl">⭐</span>
                <div className="text-left">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Your Punya Points</p>
                  <p className="text-2xl font-bold text-gold">{profile.punya_points}</p>
                </div>
                <div className="h-8 w-px bg-gray-300 dark:bg-gray-600" />
                <div className="text-left">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
                  <p className="text-2xl font-bold text-orange-500">{profile.streak.current_streak} 🔥</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 text-4xl opacity-20 animate-spin-slow">✨</div>
        <div className="absolute bottom-20 right-10 text-4xl opacity-20 animate-spin-slow">🌟</div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Transform Your Daily Practice
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-yellow-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Begin?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of practitioners on their spiritual journey
          </p>
          <Link to={isOnboarded ? '/rituals' : '/onboarding'}>
            <Button variant="secondary" size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
