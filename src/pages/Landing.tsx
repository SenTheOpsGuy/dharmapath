import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Target, 
  TrendingUp,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Star,
  CheckCircle,
  Users,
  Shield
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import { useUserStore } from '../store/userStore';

// Import products data
import productsData from '../data/products.json';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup' | 'employee';
}

function AuthModal({ isOpen, onClose, mode }: AuthModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    employeeId: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(`${mode} submitted:`, formData);
    onClose();
  };

  const modalTitle = {
    login: 'Welcome Back',
    signup: 'Join Your Spiritual Journey',
    employee: 'Employee Access'
  }[mode];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-pulse-slow">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
        
        <div className="text-center mb-6">
          <div className="text-4xl mb-4">🕉️</div>
          <h2 className="text-2xl font-bold text-gray-900">{modalTitle}</h2>
          <p className="text-gray-600 mt-2">
            {mode === 'signup' ? 'Create your account and begin your dharmic path' : 
             mode === 'employee' ? 'Access your admin dashboard' :
             'Continue your spiritual practice'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>
          )}

          {mode === 'employee' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
              <div className="relative">
                <Shield className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.employeeId}
                  onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your employee ID"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>
          )}

          <Button type="submit" variant="primary" className="w-full py-3">
            {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Access Dashboard'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        {mode !== 'employee' && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => {/* Handle mode switch */}}
                className="text-orange-600 hover:text-orange-700 font-medium ml-1"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Landing() {
  const { profile, isOnboarded } = useUserStore();
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'signup' | 'employee' }>({
    isOpen: false,
    mode: 'login'
  });

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-orange-600" />,
      title: '10 Sacred Rituals',
      description: 'From Japa meditation to Agnihotra fire ceremony, practice authentic spiritual rituals.',
    },
    {
      icon: <Target className="w-8 h-8 text-orange-600" />,
      title: 'Earn Punya Points',
      description: 'Track your spiritual progress and earn points for each ritual completion.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-orange-600" />,
      title: 'Build Streaks',
      description: 'Maintain daily practice streaks and unlock achievements along your journey.',
    },
  ];

  const benefits = [
    "Daily spiritual practice tracking",
    "Authentic Vedic ritual guidance",
    "Progress rewards and achievements",
    "Community of like-minded practitioners",
    "Personalized spiritual journey",
    "Sacred product recommendations"
  ];

  // Group products by category for better display
  const productsByCategory = productsData.reduce((acc: any, product: any) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  const categoryDisplayNames: Record<string, string> = {
    meditation: "Meditation & Prayer",
    worship: "Worship Essentials", 
    lighting: "Sacred Lighting",
    "fire-ritual": "Fire Rituals",
    aromatherapy: "Aromatherapy",
    yantra: "Sacred Geometry",
    scripture: "Spiritual Texts",
    yoga: "Yoga & Pranayama"
  };

  const openAuthModal = (mode: 'login' | 'signup' | 'employee') => {
    setAuthModal({ isOpen: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'login' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-orange-900/10 dark:via-yellow-900/10 dark:to-gray-900">
        <div className="absolute inset-0 bg-mandala opacity-5"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6 animate-bounce">🕉️</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
              Walk the Path of Dharma
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Your daily companion for spiritual rituals, meditation, and ancient wisdom practices
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {!isOnboarded ? (
                <>
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="min-w-[200px]"
                    onClick={() => openAuthModal('signup')}
                  >
                    Begin Your Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="lg" 
                    className="min-w-[200px]"
                    onClick={() => openAuthModal('login')}
                  >
                    Sign In
                  </Button>
                </>
              ) : (
                <Link to="/rituals">
                  <Button variant="primary" size="lg" className="min-w-[200px]">
                    Continue Practice
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">10K+</div>
                <div className="text-gray-600">Active Practitioners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">50K+</div>
                <div className="text-gray-600">Rituals Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">10</div>
                <div className="text-gray-600">Sacred Practices</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Transform Your Spiritual Practice
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover the power of consistent dharmic practice with our comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Benefits List */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
              What You'll Experience
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Sacred Products & Journeys
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover authentic spiritual products and their corresponding practice journeys
            </p>
          </div>

          {Object.entries(productsByCategory).map(([category, products]) => (
            <div key={category} className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white text-center">
                {categoryDisplayNames[category] || category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(products as any[]).map((product) => (
                  <Card key={product.product_id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="aspect-video bg-gradient-to-br from-orange-100 to-yellow-100 flex items-center justify-center">
                      <div className="text-4xl">
                        {category === 'meditation' && '📿'}
                        {category === 'worship' && '🙏'}
                        {category === 'lighting' && '🕯️'}
                        {category === 'fire-ritual' && '🔥'}
                        {category === 'aromatherapy' && '🌸'}
                        {category === 'yantra' && '⚡'}
                        {category === 'scripture' && '📖'}
                        {category === 'yoga' && '🧘'}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">{product.name}</h4>
                      <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                      
                      {/* Journey Benefits */}
                      <div className="mb-4">
                        <h5 className="font-medium text-gray-900 mb-2">Spiritual Journey:</h5>
                        <div className="space-y-1">
                          {category === 'meditation' && (
                            <>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Daily mantra meditation practice
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                108 repetition cycles
                              </div>
                            </>
                          )}
                          {category === 'worship' && (
                            <>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Morning and evening puja
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Sacred offering rituals
                              </div>
                            </>
                          )}
                          {category === 'lighting' && (
                            <>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Dawn and dusk lighting
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Sacred flame meditation
                              </div>
                            </>
                          )}
                          {(category === 'fire-ritual' || category === 'aromatherapy' || category === 'yantra' || category === 'scripture' || category === 'yoga') && (
                            <>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Daily practice routine
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                Progressive spiritual growth
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Points and Difficulty */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          {product.points_value} Punya Points
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                          product.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {product.difficulty}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-yellow-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-6">🙏</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Begin Your Sacred Journey?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Join thousands of practitioners on their spiritual journey
            </p>
            <Button 
              variant="secondary" 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-gray-100 min-w-[200px]"
              onClick={() => openAuthModal('signup')}
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-white text-lg font-semibold mb-2">Join Our Community</h3>
              <p className="text-gray-300">Connect with fellow practitioners on the dharmic path</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                onClick={() => openAuthModal('signup')}
                className="min-w-[120px]"
              >
                <Users className="w-4 h-4 mr-2" />
                Sign Up
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => openAuthModal('login')}
                className="bg-transparent border border-gray-600 text-white hover:bg-gray-800 min-w-[120px]"
              >
                Sign In
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => openAuthModal('employee')}
                className="bg-transparent border border-gray-600 text-white hover:bg-gray-800 min-w-[140px]"
              >
                <Shield className="w-4 h-4 mr-2" />
                Employee Login
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModal.isOpen}
        onClose={closeAuthModal}
        mode={authModal.mode}
      />
    </div>
  );
}