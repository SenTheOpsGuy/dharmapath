import { useState, useEffect } from 'react';
import JourneyPage from '../components/JourneyPage';
import { usePricing } from '../hooks/usePricing';

export default function LandingSimple() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showEmployee, setShowEmployee] = useState(false);
  const [currentJourney, setCurrentJourney] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const { pricing, formatPrice, changeCurrency, availableCurrencies, isLoading } = usePricing();

  // Cursor tracking for responsive animations
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Journey data for each product
  const journeyData: Record<string, any> = {
    mala: {
      product: {
        id: 'mala',
        title: 'Tulsi/Rudraksha Mala',
        subtitle: 'Sacred 108-bead prayer mala for daily Japa meditation',
        icon: '📿',
        basePrice: 49.99, // USD base price
        description: '108-bead prayer mala for Japa meditation and mantra chanting',
        points: 50,
        difficulty: 'Beginner',
        category: 'meditation'
      },
      journey: {
        title: 'Sacred Japa Meditation Journey',
        description: 'Transform your mind and spirit through the ancient practice of Japa meditation. Each bead guides you deeper into divine connection, creating a powerful daily ritual that brings peace, clarity, and spiritual growth.',
        duration: '21-Day Practice',
        steps: [
          {
            title: 'Sacred Preparation',
            description: 'Learn to prepare your sacred space and consecrate your mala. Understand the significance of each bead and the spiritual power they hold.',
            duration: 'Days 1-3',
            benefits: ['Creates sacred atmosphere', 'Builds reverence', 'Connects with tradition'],
            tips: ['Face east during practice', 'Use same time daily', 'Keep mala clean and blessed']
          },
          {
            title: 'Basic Japa Practice',
            description: 'Begin with simple mantras like "Om" or "So Hum". Learn proper finger placement and breathing techniques for enhanced meditation.',
            duration: 'Days 4-10',
            benefits: ['Calms the mind', 'Improves focus', 'Reduces stress and anxiety'],
            tips: ['Start with 108 repetitions', 'Use middle finger and thumb', 'Breathe naturally with each bead']
          },
          {
            title: 'Advanced Mantras',
            description: 'Progress to longer mantras like "Om Namah Shivaya" or "Om Mani Padme Hum". Deepen your spiritual connection and understanding.',
            duration: 'Days 11-17',
            benefits: ['Expands consciousness', 'Connects with divine energy', 'Builds spiritual strength'],
            tips: ['Learn correct pronunciation', 'Understand mantra meaning', 'Feel vibrations in your body']
          },
          {
            title: 'Mastery & Integration',
            description: 'Integrate Japa into daily life. Practice during walks, quiet moments, and as a tool for spiritual transformation.',
            duration: 'Days 18-21',
            benefits: ['Creates lasting peace', 'Transforms daily experience', 'Builds unshakeable faith'],
            tips: ['Practice during daily activities', 'Share with community', 'Continue lifelong practice']
          }
        ],
        benefits: [
          'Reduces stress and anxiety naturally',
          'Improves concentration and mental clarity',
          'Connects you with ancient wisdom traditions',
          'Creates lasting inner peace and tranquility',
          'Develops spiritual discipline and devotion',
          'Transforms negative thoughts into positive energy'
        ],
        testimonials: [
          {
            name: 'Priya Sharma',
            quote: 'The Japa practice with my Tulsi mala has completely transformed my daily routine. I feel more centered, peaceful, and connected to my spiritual path than ever before.',
            location: 'Mumbai, India'
          },
          {
            name: 'David Chen',
            quote: 'As a beginner to meditation, the mala gave me something tangible to focus on. The 21-day journey guide made it so easy to build a consistent practice.',
            location: 'San Francisco, USA'
          },
          {
            name: 'Sarah Thompson',
            quote: 'The quality of this mala is exceptional. Each bead feels blessed and sacred. My meditation practice has deepened tremendously since I started using it.',
            location: 'London, UK'
          }
        ]
      }
    },
    puja: {
      product: {
        id: 'puja',
        title: 'Sacred Puja Thali Set',
        subtitle: 'Complete brass ceremonial set for daily worship',
        icon: '🙏',
        basePrice: 89.99, // USD base price
        description: 'Complete brass thali set with diya, bell, incense holder for daily puja',
        points: 75,
        difficulty: 'Beginner',
        category: 'worship'
      },
      journey: {
        title: 'Daily Puja Mastery Journey',
        description: 'Establish a profound connection with the divine through traditional puja ceremonies. Learn authentic rituals passed down through generations, creating a sacred daily practice that brings blessings and spiritual fulfillment.',
        duration: '30-Day Practice',
        steps: [
          {
            title: 'Sacred Space Creation',
            description: 'Set up your personal altar and learn the significance of each puja item. Create a dedicated space that invites divine presence.',
            duration: 'Days 1-5',
            benefits: ['Establishes sacred energy', 'Creates spiritual focus', 'Honors tradition'],
            tips: ['Choose quiet corner', 'Face north or east', 'Keep space clean and dedicated']
          },
          {
            title: 'Morning Puja Rituals',
            description: 'Master the essential morning puja sequence: lighting diya, offering flowers, chanting prayers, and expressing gratitude.',
            duration: 'Days 6-15',
            benefits: ['Starts day with devotion', 'Invites divine blessings', 'Creates positive energy'],
            tips: ['Wake before sunrise', 'Bathe before puja', 'Offer fresh flowers daily']
          },
          {
            title: 'Evening Prayers',
            description: 'Learn beautiful evening aarti and gratitude practices. Close each day with devotion and reflection on divine grace.',
            duration: 'Days 16-25',
            benefits: ['Ends day peacefully', 'Releases daily stress', 'Cultivates gratitude'],
            tips: ['Light incense for aarti', 'Sing with devotion', 'Reflect on daily blessings']
          },
          {
            title: 'Festival Celebrations',
            description: 'Understand how to honor special occasions and festivals with enhanced puja ceremonies and offerings.',
            duration: 'Days 26-30',
            benefits: ['Connects with community', 'Honors sacred calendar', 'Deepens spiritual joy'],
            tips: ['Learn festival significance', 'Prepare special offerings', 'Invite others to join']
          }
        ],
        benefits: [
          'Creates sacred rhythm in daily life',
          'Connects with ancient spiritual traditions',
          'Brings divine blessings and protection',
          'Develops devotional heart and humility',
          'Purifies home environment and energy',
          'Strengthens family spiritual bonds'
        ],
        testimonials: [
          {
            name: 'Anjali Patel',
            quote: 'This puja set is absolutely beautiful and authentic. The daily practice has brought so much peace and positive energy to our home. Our children love participating too!',
            location: 'Delhi, India'
          },
          {
            name: 'Michael Rodriguez',
            quote: 'As someone new to Hindu traditions, this set and the guided journey made it easy to start a meaningful practice. The quality is outstanding and feels truly sacred.',
            location: 'Austin, USA'
          },
          {
            name: 'Elena Rossi',
            quote: 'The evening aarti with this beautiful thali has become the highlight of my day. It creates such a peaceful, divine atmosphere in my home.',
            location: 'Rome, Italy'
          }
        ]
      }
    },
    diyas: {
      product: {
        id: 'diyas',
        title: 'Sacred Diyas Set',
        subtitle: 'Traditional terracotta oil lamps for light ceremonies',
        icon: '🕯️',
        basePrice: 24.99, // USD base price
        description: 'Traditional terracotta oil lamps for Deepam lighting ritual',
        points: 40,
        difficulty: 'Beginner',
        category: 'lighting'
      },
      journey: {
        title: 'Sacred Light Ceremony Journey',
        description: 'Illuminate your spiritual path through the ancient practice of diya lighting. Connect with the divine light within and around you, creating powerful ceremonies that dispel darkness and invite divine blessings.',
        duration: '14-Day Practice',
        steps: [
          {
            title: 'Understanding Sacred Fire',
            description: 'Learn the spiritual significance of fire in Vedic traditions and how light ceremonies connect us to cosmic energy.',
            duration: 'Days 1-2',
            benefits: ['Understand fire worship', 'Connect with tradition', 'Appreciate light symbolism'],
            tips: ['Study fire element significance', 'Prepare quality oil', 'Choose pure cotton wicks']
          },
          {
            title: 'Dawn Light Ceremony',
            description: 'Master the sunrise diya lighting ritual, welcoming divine light and setting positive intentions for the day.',
            duration: 'Days 3-7',
            benefits: ['Starts day with light', 'Creates positive energy', 'Connects with solar energy'],
            tips: ['Wake before sunrise', 'Face east while lighting', 'Offer prayers to sun']
          },
          {
            title: 'Dusk Light Offering',
            description: 'Learn the evening lamp ceremony, expressing gratitude and creating a bridge between day and night energies.',
            duration: 'Days 8-12',
            benefits: ['Honors day\'s end', 'Creates peaceful transition', 'Expresses gratitude'],
            tips: ['Light at sunset', 'Offer flowers to flame', 'Reflect on day\'s blessings']
          },
          {
            title: 'Festival Light Celebrations',
            description: 'Understand special occasions like Deepavali and how to create elaborate light displays for maximum spiritual impact.',
            duration: 'Days 13-14',
            benefits: ['Celebrates divine light', 'Creates community joy', 'Honors sacred calendar'],
            tips: ['Arrange multiple diyas', 'Create patterns with lights', 'Share with neighbors']
          }
        ],
        benefits: [
          'Dispels negative energy and darkness',
          'Creates sacred atmosphere in home',
          'Connects with ancient light traditions',
          'Brings peace and divine presence',
          'Purifies environment naturally',
          'Develops reverence for natural elements'
        ],
        testimonials: [
          {
            name: 'Kavitha Nair',
            quote: 'These diyas are perfectly crafted and hold oil beautifully. The daily lighting ceremony has become my favorite spiritual practice - so simple yet profound.',
            location: 'Kerala, India'
          },
          {
            name: 'James Wilson',
            quote: 'I never understood the power of light ceremonies until I started this practice. The energy shift in my home is remarkable - so much more peaceful and positive.',
            location: 'Seattle, USA'
          },
          {
            name: 'Maria Santos',
            quote: 'The quality of these traditional diyas is exceptional. They remind me of my grandmother\'s prayers and bring that same sacred energy to my modern life.',
            location: 'Barcelona, Spain'
          }
        ]
      }
    }
  };

  // Show journey page if selected
  if (currentJourney && journeyData[currentJourney]) {
    const productData = journeyData[currentJourney].product;
    const pricing = formatPrice(productData.basePrice, true);
    
    return (
      <JourneyPage 
        product={{
          ...productData,
          price: pricing.currentPrice,
          originalPrice: pricing.originalPrice
        }}
        journey={journeyData[currentJourney].journey}
        onBack={() => setCurrentJourney(null)}
        formatPrice={formatPrice}
        currencyInfo={{ pricing: pricing.currency, availableCurrencies, changeCurrency }}
      />
    );
  }
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(45deg, #fef3e2 0%, #fed7aa 25%, #fef3e2 50%, #fdba74 75%, #fef3e2 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 8s ease infinite',
      fontFamily: 'Inter, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {/* Floating OM symbols */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              fontSize: `${Math.random() * 40 + 20}px`,
              color: 'rgba(234, 88, 12, 0.1)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float${i % 3 + 1} ${Math.random() * 6 + 8}s ease-in-out infinite`,
              transform: `translateX(${mousePosition.x * (i * 0.01)- 50}px) translateY(${mousePosition.y * (i * 0.01) - 50}px)`
            }}
          >
            🕉️
          </div>
        ))}
        
        {/* Sacred geometry patterns */}
        {[...Array(5)].map((_, i) => (
          <div
            key={`geo-${i}`}
            style={{
              position: 'absolute',
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              border: '2px solid rgba(234, 88, 12, 0.08)',
              borderRadius: i % 2 === 0 ? '50%' : '0%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `spin ${Math.random() * 20 + 15}s linear infinite`,
              transform: `scale(${1 + Math.sin((mousePosition.x + mousePosition.y) * 0.001) * 0.2})`
            }}
          />
        ))}
      </div>

      {/* Global Styles */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          @keyframes float1 {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
            25% { transform: translateY(-20px) rotate(90deg); opacity: 0.6; }
            50% { transform: translateY(-10px) rotate(180deg); opacity: 0.4; }
            75% { transform: translateY(-15px) rotate(270deg); opacity: 0.7; }
          }
          
          @keyframes float2 {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
            33% { transform: translateY(-15px) rotate(120deg); opacity: 0.5; }
            66% { transform: translateY(-25px) rotate(240deg); opacity: 0.3; }
          }
          
          @keyframes float3 {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
            50% { transform: translateY(-30px) rotate(180deg); opacity: 0.8; }
          }
          
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes dharmaTransition {
            0% { transform: scale(1) rotate(0deg); opacity: 0.8; }
            50% { transform: scale(1.1) rotate(180deg); opacity: 1; }
            100% { transform: scale(1) rotate(360deg); opacity: 0.8; }
          }
        `}
      </style>
      {/* Currency Selector */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 100,
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '8px 16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        border: '2px solid #fed7aa'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
            {isLoading ? '🌍 Detecting...' : `🌍 ${pricing.country}`}
          </span>
          <select
            value={pricing.currency}
            onChange={(e) => changeCurrency(e.target.value)}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              fontSize: '14px',
              fontWeight: '600',
              color: '#ea580c',
              cursor: 'pointer'
            }}
          >
            {availableCurrencies.map(currency => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, rgba(254, 215, 170, 0.9) 0%, rgba(254, 243, 226, 0.9) 50%, rgba(255, 255, 255, 0.9) 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 10,
        backdropFilter: 'blur(5px)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          {/* Ornate border decoration */}
          <div style={{
            position: 'absolute',
            top: '-40px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '32px',
            display: 'flex',
            gap: '20px',
            opacity: 0.6
          }}>
            <span style={{ animation: 'dharmaTransition 4s ease-in-out infinite' }}>⚡</span>
            <span style={{ animation: 'dharmaTransition 4s ease-in-out infinite 1s' }}>🪷</span>
            <span style={{ animation: 'dharmaTransition 4s ease-in-out infinite 2s' }}>⚡</span>
          </div>
          
          <div style={{ 
            fontSize: '60px', 
            marginBottom: '20px',
            filter: `drop-shadow(${Math.sin(mousePosition.x * 0.01) * 2}px ${Math.cos(mousePosition.y * 0.01) * 2}px 10px rgba(234, 88, 12, 0.3))`,
            transition: 'filter 0.3s ease',
            animation: 'dharmaTransition 6s ease-in-out infinite'
          }}>🕉️</div>
          <h1 style={{ 
            fontSize: '48px', 
            fontWeight: 'bold', 
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626, #f59e0b)',
            backgroundSize: '300% 300%',
            animation: 'gradientShift 3s ease infinite',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 4px 8px rgba(234, 88, 12, 0.3)',
            transform: `translateX(${Math.sin(mousePosition.x * 0.01) * 3}px) translateY(${Math.cos(mousePosition.y * 0.01) * 2}px)`,
            transition: 'transform 0.3s ease'
          }}>
            Walk the Path of Dharma
          </h1>
          <p style={{ 
            fontSize: '20px', 
            color: '#4b5563', 
            marginBottom: '40px',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Your daily companion for spiritual rituals, meditation, and ancient wisdom practices
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setShowSignup(true)}
              style={{
                backgroundColor: '#ea580c',
                color: 'white',
                padding: '12px 32px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                minWidth: '180px'
              }}
            >
              Begin Your Journey →
            </button>
            <button 
              onClick={() => setShowLogin(true)}
              style={{
                backgroundColor: 'transparent',
                color: '#ea580c',
                padding: '12px 32px',
                border: '2px solid #ea580c',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                minWidth: '120px'
              }}
            >
              Sign In
            </button>
          </div>

          {/* Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            marginTop: '60px',
            maxWidth: '600px',
            margin: '60px auto 0'
          }}>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>10K+</div>
              <div style={{ color: '#6b7280' }}>Active Practitioners</div>
            </div>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>50K+</div>
              <div style={{ color: '#6b7280' }}>Rituals Completed</div>
            </div>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ea580c' }}>10</div>
              <div style={{ color: '#6b7280' }}>Sacred Practices</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 20px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            textAlign: 'center', 
            marginBottom: '60px',
            color: '#1f2937'
          }}>
            Transform Your Spiritual Practice
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px' 
          }}>
            <div style={{ 
              textAlign: 'center',
              padding: '40px',
              backgroundColor: '#fafafa',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✨</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>10 Sacred Rituals</h3>
              <p style={{ color: '#6b7280' }}>From Japa meditation to Agnihotra fire ceremony, practice authentic spiritual rituals.</p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '40px',
              backgroundColor: '#fafafa',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎯</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Earn Punya Points</h3>
              <p style={{ color: '#6b7280' }}>Track your spiritual progress and earn points for each ritual completion.</p>
            </div>
            
            <div style={{ 
              textAlign: 'center',
              padding: '40px',
              backgroundColor: '#fafafa',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📈</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Build Streaks</h3>
              <p style={{ color: '#6b7280' }}>Maintain daily practice streaks and unlock achievements along your journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section style={{ 
        padding: '80px 20px', 
        background: 'linear-gradient(45deg, rgba(249, 250, 251, 0.95) 0%, rgba(254, 243, 226, 0.95) 50%, rgba(249, 250, 251, 0.95) 100%)',
        position: 'relative',
        zIndex: 10,
        backdropFilter: 'blur(5px)'
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          height: '20px',
          background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 20px, rgba(234, 88, 12, 0.1) 20px, rgba(234, 88, 12, 0.1) 40px)',
          zIndex: -1
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          height: '20px',
          background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 20px, rgba(234, 88, 12, 0.1) 20px, rgba(234, 88, 12, 0.1) 40px)',
          zIndex: -1
        }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative' }}>
            {/* Ornate title decoration */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '20px'
            }}>
              <div style={{ fontSize: '24px', animation: 'dharmaTransition 5s ease-in-out infinite' }}>🪷</div>
              <div style={{ fontSize: '20px', animation: 'dharmaTransition 5s ease-in-out infinite 1s' }}>⚡</div>
              <div style={{ fontSize: '28px', animation: 'dharmaTransition 5s ease-in-out infinite 2s' }}>🕉️</div>
              <div style={{ fontSize: '20px', animation: 'dharmaTransition 5s ease-in-out infinite 3s' }}>⚡</div>
              <div style={{ fontSize: '24px', animation: 'dharmaTransition 5s ease-in-out infinite 4s' }}>🪷</div>
            </div>
            
            <h2 style={{ 
              fontSize: '36px', 
              fontWeight: 'bold', 
              textAlign: 'center', 
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626)',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 4s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              position: 'relative'
            }}>
              ✨ Sacred Products & Spiritual Journeys ✨
            </h2>
            
            <div style={{
              width: '120px',
              height: '4px',
              background: 'linear-gradient(90deg, #ea580c, #eab308, #dc2626)',
              margin: '0 auto',
              borderRadius: '2px',
              animation: 'gradientShift 3s ease infinite'
            }}></div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '24px' 
          }}>
            {[
              { id: 'mala', icon: '📿', title: 'Tulsi/Rudraksha Mala', desc: '108-bead prayer mala for Japa meditation and mantra chanting', points: 50, level: 'Beginner', hasJourney: true },
              { id: 'puja', icon: '🙏', title: 'Puja Thali Set', desc: 'Complete brass thali set with diya, bell, incense holder for daily puja', points: 75, level: 'Beginner', hasJourney: true },
              { id: 'diyas', icon: '🕯️', title: 'Sacred Diyas', desc: 'Traditional terracotta oil lamps for Deepam lighting ritual', points: 40, level: 'Beginner', hasJourney: true },
              { id: 'agnihotra', icon: '🔥', title: 'Agnihotra Kit', desc: 'Copper pyramid fire offering kit for Vedic Agnihotra ritual', points: 100, level: 'Advanced', hasJourney: false },
              { id: 'incense', icon: '🌸', title: 'Incense & Dhoop Set', desc: 'Premium incense sticks and dhoop cones for meditation preparation', points: 30, level: 'Beginner', hasJourney: false },
              { id: 'yantra', icon: '⚡', title: 'Shri Yantra', desc: 'Sacred geometric yantra for placement, energization, and meditation', points: 80, level: 'Intermediate', hasJourney: false }
            ].map((product, index) => (
              <div key={index} style={{ 
                backgroundColor: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ 
                  height: '200px',
                  background: 'linear-gradient(135deg, #fed7aa, #fef3e2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '64px'
                }}>
                  {product.icon}
                </div>
                <div style={{ padding: '24px' }}>
                  <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{product.title}</h4>
                  <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px', lineHeight: '1.5' }}>{product.desc}</p>
                  
                  <div style={{ marginBottom: '16px' }}>
                    <h5 style={{ fontWeight: '500', marginBottom: '8px' }}>Spiritual Journey:</h5>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ color: '#eab308', marginRight: '4px' }}>⭐</span>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>Daily practice routine</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ color: '#eab308', marginRight: '4px' }}>⭐</span>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>Progressive spiritual growth</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ 
                      backgroundColor: '#fed7aa', 
                      color: '#ea580c', 
                      padding: '4px 12px', 
                      borderRadius: '16px', 
                      fontSize: '12px', 
                      fontWeight: '500' 
                    }}>
                      {product.points} Punya Points
                    </span>
                    <span style={{ 
                      backgroundColor: product.level === 'Beginner' ? '#dcfce7' : product.level === 'Intermediate' ? '#fef3c7' : '#fee2e2',
                      color: product.level === 'Beginner' ? '#166534' : product.level === 'Intermediate' ? '#92400e' : '#dc2626',
                      padding: '4px 12px', 
                      borderRadius: '16px', 
                      fontSize: '12px', 
                      fontWeight: '500' 
                    }}>
                      {product.level}
                    </span>
                  </div>

                  {product.hasJourney ? (
                    <button 
                      onClick={() => setCurrentJourney(product.id)}
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                        color: 'white',
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 4px 8px -2px rgba(234, 88, 12, 0.4)',
                        transition: 'all 0.2s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 6px 12px -2px rgba(234, 88, 12, 0.5)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 8px -2px rgba(234, 88, 12, 0.4)';
                      }}
                    >
                      🚀 Start Sacred Journey →
                    </button>
                  ) : (
                    <button 
                      style={{
                        width: '100%',
                        backgroundColor: '#f3f4f6',
                        color: '#6b7280',
                        padding: '12px 24px',
                        border: '1px solid #d1d5db',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      🔜 Journey Coming Soon
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ 
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #ea580c, #eab308)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ fontSize: '48px', marginBottom: '24px' }}>🙏</div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
            Ready to Begin Your Sacred Journey?
          </h2>
          <p style={{ fontSize: '20px', color: '#fed7aa', marginBottom: '32px' }}>
            Join thousands of practitioners on their spiritual journey
          </p>
          <button 
            onClick={() => setShowSignup(true)}
            style={{
              backgroundColor: 'white',
              color: '#ea580c',
              padding: '16px 32px',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Get Started Now →
          </button>
        </div>
      </section>

      {/* Footer Auth */}
      <section style={{ 
        padding: '48px 20px',
        backgroundColor: '#1f2937'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: window.innerWidth < 768 ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px'
          }}>
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Join Our Community</h3>
              <p style={{ color: '#9ca3af' }}>Connect with fellow practitioners on the dharmic path</p>
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setShowSignup(true)}
                style={{
                  backgroundColor: '#ea580c',
                  color: 'white',
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                👥 Sign Up
              </button>
              <button 
                onClick={() => setShowLogin(true)}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '12px 24px',
                  border: '1px solid #4b5563',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Sign In
              </button>
              <button 
                onClick={() => setShowEmployee(true)}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '12px 24px',
                  border: '1px solid #4b5563',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                🛡️ Employee Login
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Modals */}
      {showSignup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>🕉️</div>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>Join Your Spiritual Journey</h3>
              <p style={{ color: '#6b7280' }}>Create your account and begin your dharmic path</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input
                type="text"
                placeholder="Full Name"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#ea580c',
                  color: 'white',
                  padding: '12px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Create Account →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setShowSignup(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showLogin && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>🕉️</div>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>Welcome Back</h3>
              <p style={{ color: '#6b7280' }}>Continue your spiritual practice</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#ea580c',
                  color: 'white',
                  padding: '12px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Sign In →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setShowLogin(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showEmployee && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '32px', marginBottom: '16px' }}>🛡️</div>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>Employee Access</h3>
              <p style={{ color: '#6b7280' }}>Access your admin dashboard</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input
                type="text"
                placeholder="Employee ID"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#ea580c',
                  color: 'white',
                  padding: '12px',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Access Dashboard →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                onClick={() => setShowEmployee(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}