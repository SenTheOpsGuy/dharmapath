import { useState, useEffect } from 'react';
import JourneyPage from '../components/JourneyPage';
import SacredThread from '../components/SacredThread';
import { usePricing } from '../hooks/usePricing';

export default function LandingMaximalist() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showEmployee, setShowEmployee] = useState(false);
  const [currentJourney, setCurrentJourney] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState(0);
  const { pricing, formatPrice, changeCurrency, availableCurrencies, isLoading } = usePricing();

  // Scroll tracking for parallax effects and active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrollY(scrollPosition);
      
      // Calculate which section is active based on scroll position
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercentage = scrollPosition / (documentHeight - windowHeight);
      
      if (scrollPercentage < 0.15) setActiveSection(0); // Divine Welcome
      else if (scrollPercentage < 0.35) setActiveSection(1); // Sacred Practices
      else if (scrollPercentage < 0.65) setActiveSection(2); // Spiritual Tools
      else if (scrollPercentage < 0.85) setActiveSection(3); // Begin Journey
      else setActiveSection(4); // Community
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Journey data for each product
  const journeyData: Record<string, any> = {
    mala: {
      product: {
        id: 'mala',
        title: 'Tulsi/Rudraksha Mala',
        subtitle: 'Sacred 108-bead prayer mala for daily Japa meditation',
        icon: '📿',
        basePrice: 49.99,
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
        basePrice: 89.99,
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
        basePrice: 24.99,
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

  if (currentJourney && journeyData[currentJourney]) {
    const productData = journeyData[currentJourney].product;
    const pricingData = formatPrice(productData.basePrice, true);
    
    return (
      <JourneyPage 
        product={{
          ...productData,
          price: pricingData.currentPrice,
          originalPrice: pricingData.originalPrice
        }}
        journey={journeyData[currentJourney].journey}
        onBack={() => setCurrentJourney(null)}
        formatPrice={formatPrice}
        currencyInfo={{ pricing: pricingData.currency, availableCurrencies, changeCurrency }}
      />
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef3e2 0%, #fed7aa 20%, #fbbf24 40%, #f59e0b 60%, #ea580c 80%, #dc2626 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientFlow 15s ease infinite',
      fontFamily: 'Georgia, serif',
      position: 'relative'
    }}>
      {/* Sacred Thread - Interactive Vertical Line on Left Side */}
      {/* Sacred Thread - Interactive Navigation */}
      <SacredThread activeSection={activeSection} />

      {/* Ornate Background Patterns */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.15
      }}>
        {/* Mandala patterns */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`mandala-${i}`}
            style={{
              position: 'absolute',
              fontSize: `${Math.random() * 80 + 40}px`,
              left: `${(i * 25) % 100}%`,
              top: `${(i * 30) % 100}%`,
              animation: `float ${Math.random() * 10 + 15}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
              transform: `translateY(${scrollY * (i * 0.02)}px)`
            }}
          >
            {['🕉️', '🪷', '⚡', '✨', '🌟', '💫'][i % 6]}
          </div>
        ))}
        
        {/* Decorative borders */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`border-${i}`}
            style={{
              position: 'absolute',
              width: `${Math.random() * 300 + 150}px`,
              height: `${Math.random() * 300 + 150}px`,
              border: `${Math.random() * 3 + 2}px solid rgba(234, 88, 12, 0.2)`,
              borderRadius: i % 3 === 0 ? '50%' : i % 3 === 1 ? '0%' : '30%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `rotate ${Math.random() * 30 + 20}s linear infinite`,
              animationDirection: i % 2 === 0 ? 'normal' : 'reverse'
            }}
          />
        ))}
      </div>

      {/* Global Animations */}
      <style>
        {`
          @keyframes gradientFlow {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
            50% { transform: translateY(-30px) rotate(180deg); opacity: 0.6; }
          }
          
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.9; }
          }
          
          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }
          
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(234, 88, 12, 0.5), 0 0 40px rgba(234, 88, 12, 0.3); }
            50% { box-shadow: 0 0 30px rgba(234, 88, 12, 0.7), 0 0 60px rgba(234, 88, 12, 0.5); }
          }
        `}
      </style>

      {/* Currency Selector - Enhanced */}
      <div style={{
        position: 'fixed',
        top: '30px',
        right: '30px',
        zIndex: 100,
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '12px 20px',
        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2), 0 0 30px rgba(234, 88, 12, 0.3)',
        border: '3px solid #fed7aa',
        animation: 'glow 3s ease-in-out infinite'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#374151' }}>
            {isLoading ? '🌍 Detecting...' : `🌍 ${pricing.country}`}
          </span>
          <select
            value={pricing.currency}
            onChange={(e) => changeCurrency(e.target.value)}
            style={{
              border: '2px solid #ea580c',
              backgroundColor: '#fef3e2',
              fontSize: '16px',
              fontWeight: '700',
              color: '#ea580c',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '8px'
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

      {/* Hero Section - Maximalist */}
      <section style={{ 
        background: 'linear-gradient(135deg, rgba(254, 243, 226, 0.95) 0%, rgba(254, 215, 170, 0.95) 50%, rgba(251, 191, 36, 0.95) 100%)',
        padding: '100px 30px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 10,
        backdropFilter: 'blur(10px)',
        borderBottom: '8px solid #ea580c',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)'
      }}>
        {/* Ornate Top Border */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          height: '30px',
          background: 'repeating-linear-gradient(90deg, #ea580c 0px, #ea580c 20px, #eab308 20px, #eab308 40px, #dc2626 40px, #dc2626 60px)',
          opacity: 0.8
        }}></div>

        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
          {/* Main OM Symbol */}
          <div style={{ 
            fontSize: '120px', 
            marginBottom: '30px',
            filter: 'drop-shadow(0 8px 16px rgba(234, 88, 12, 0.5))',
            animation: 'pulse 4s ease-in-out infinite'
          }}>🕉️</div>
          
          <h1 style={{ 
            fontSize: '56px', 
            fontWeight: 'bold', 
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626, #f59e0b, #ea580c)',
            backgroundSize: '300% 300%',
            animation: 'gradientFlow 5s ease infinite',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 4px 8px rgba(234, 88, 12, 0.3)',
            lineHeight: '1.3',
            fontFamily: 'Georgia, serif',
            letterSpacing: '1px'
          }}>
            ✨ Walk the Sacred Path of Dharma ✨
          </h1>
          
          <p style={{ 
            fontSize: '24px', 
            color: '#92400e', 
            marginBottom: '50px',
            maxWidth: '900px',
            margin: '0 auto 50px',
            lineHeight: '1.4',
            fontWeight: '500',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.8)'
          }}>
            🙏 Your Daily Companion for Spiritual Rituals, Meditation, and Ancient Wisdom Practices 🙏
          </p>

          {/* CTA Buttons - Large and Prominent */}
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <button 
              onClick={() => setShowSignup(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(234, 88, 12, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(234, 88, 12, 0.4)';
              }}
              style={{
                background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                color: 'white',
                padding: '20px 50px',
                border: '4px solid #fbbf24',
                borderRadius: '20px',
                fontSize: '24px',
                fontWeight: 'bold',
                cursor: 'pointer',
                minWidth: '280px',
                boxShadow: '0 10px 30px rgba(234, 88, 12, 0.4)',
                transition: 'all 0.3s ease',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
            >
              🚀 Begin Your Sacred Journey →
            </button>
            <button 
              onClick={() => setShowLogin(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05) translateY(-3px)';
                e.currentTarget.style.backgroundColor = '#ea580c';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#ea580c';
              }}
              style={{
                backgroundColor: 'white',
                color: '#ea580c',
                padding: '20px 50px',
                border: '4px solid #ea580c',
                borderRadius: '20px',
                fontSize: '24px',
                fontWeight: 'bold',
                cursor: 'pointer',
                minWidth: '200px',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.3s ease'
              }}
            >
              🔐 Sign In
            </button>
          </div>

          {/* Stats - Enhanced with Icons */}
          <div style={{ 
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '60px',
            flexWrap: 'wrap',
            padding: '40px',
            background: 'rgba(255, 255, 255, 0.7)',
            borderRadius: '30px',
            border: '4px solid #fbbf24',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '56px', marginBottom: '10px' }}>👥</div>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#ea580c', marginBottom: '8px' }}>10K+</div>
              <div style={{ fontSize: '20px', color: '#92400e', whiteSpace: 'nowrap', fontWeight: '600' }}>Active Practitioners</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '56px', marginBottom: '10px' }}>🎯</div>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#ea580c', marginBottom: '8px' }}>50K+</div>
              <div style={{ fontSize: '20px', color: '#92400e', whiteSpace: 'nowrap', fontWeight: '600' }}>Rituals Completed</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '56px', marginBottom: '10px' }}>✨</div>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#ea580c', marginBottom: '8px' }}>10</div>
              <div style={{ fontSize: '20px', color: '#92400e', whiteSpace: 'nowrap', fontWeight: '600' }}>Sacred Practices</div>
            </div>
          </div>
        </div>

        {/* Ornate Bottom Border */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          height: '30px',
          background: 'repeating-linear-gradient(90deg, #dc2626 0px, #dc2626 20px, #eab308 20px, #eab308 40px, #ea580c 40px, #ea580c 60px)',
          opacity: 0.8
        }}></div>
      </section>

      {/* Features Section - Ornate Cards */}
      <section style={{ 
        padding: '100px 30px', 
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(254, 243, 226, 0.95) 100%)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {/* Section Title */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '30px',
              fontSize: '40px'
            }}>
              <span>🌟</span>
              <span>✨</span>
              <span>💫</span>
              <span>✨</span>
              <span>🌟</span>
            </div>
            
            <h2 style={{ 
              fontSize: '56px', 
              fontWeight: 'bold', 
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626)',
              backgroundSize: '200% 200%',
              animation: 'gradientFlow 4s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Georgia, serif'
            }}>
              ✨ Transform Your Spiritual Practice ✨
            </h2>
            
            <div style={{
              width: '200px',
              height: '6px',
              background: 'linear-gradient(90deg, #ea580c, #eab308, #dc2626)',
              margin: '0 auto',
              borderRadius: '3px',
              animation: 'shimmer 3s linear infinite',
              backgroundSize: '200% 100%'
            }}></div>
          </div>
          
          {/* Feature Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '40px' 
          }}>
            {[
              { icon: '✨', title: '10 Sacred Rituals', desc: 'From Japa meditation to Agnihotra fire ceremony, practice authentic spiritual rituals passed down through generations.', color: '#ea580c' },
              { icon: '🎯', title: 'Earn Punya Points', desc: 'Track your spiritual progress and earn divine merit points for each ritual completion and milestone achieved.', color: '#eab308' },
              { icon: '📈', title: 'Build Sacred Streaks', desc: 'Maintain daily practice streaks and unlock powerful achievements along your spiritual journey.', color: '#dc2626' }
            ].map((feature, index) => (
              <div 
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ 
                  textAlign: 'center',
                  padding: '50px 40px',
                  background: hoveredCard === index 
                    ? `linear-gradient(135deg, ${feature.color}15, ${feature.color}30)` 
                    : 'white',
                  borderRadius: '30px',
                  boxShadow: hoveredCard === index 
                    ? `0 20px 60px ${feature.color}40` 
                    : '0 10px 30px rgba(0, 0, 0, 0.15)',
                  border: `5px solid ${feature.color}`,
                  transition: 'all 0.4s ease',
                  transform: hoveredCard === index ? 'translateY(-10px) scale(1.03)' : 'translateY(0) scale(1)',
                  cursor: 'pointer'
                }}>
                <div style={{ 
                  fontSize: '80px', 
                  marginBottom: '25px',
                  animation: hoveredCard === index ? 'pulse 1s ease-in-out infinite' : 'none'
                }}>{feature.icon}</div>
                <h3 style={{ 
                  fontSize: '32px', 
                  fontWeight: 'bold', 
                  marginBottom: '20px',
                  color: feature.color,
                  fontFamily: 'Georgia, serif'
                }}>{feature.title}</h3>
                <p style={{ 
                  fontSize: '20px',
                  color: '#4b5563',
                  lineHeight: '1.7',
                  fontWeight: '500'
                }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section - Maximalist Cards */}
      <section style={{ 
        padding: '100px 30px', 
        background: 'linear-gradient(135deg, rgba(254, 243, 226, 0.98) 0%, rgba(254, 215, 170, 0.98) 50%, rgba(254, 243, 226, 0.98) 100%)',
        position: 'relative',
        zIndex: 10,
        borderTop: '8px solid #ea580c',
        borderBottom: '8px solid #ea580c'
      }}>
        {/* Decorative Top Pattern */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          height: '40px',
          background: 'repeating-linear-gradient(45deg, transparent 0px, transparent 10px, rgba(234, 88, 12, 0.1) 10px, rgba(234, 88, 12, 0.1) 20px)',
          zIndex: -1
        }}></div>
        
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {/* Section Title */}
          <div style={{ textAlign: 'center', marginBottom: '80px', position: 'relative' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '30px',
              marginBottom: '30px',
              fontSize: '48px'
            }}>
              <span>🪷</span>
              <span>⚡</span>
              <span style={{ fontSize: '64px' }}>🕉️</span>
              <span>⚡</span>
              <span>🪷</span>
            </div>
            
            <h2 style={{ 
              fontSize: '60px', 
              fontWeight: 'bold', 
              marginBottom: '25px',
              background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626, #f59e0b)',
              backgroundSize: '300% 300%',
              animation: 'gradientFlow 5s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Georgia, serif',
              lineHeight: '1.2'
            }}>
              🌟 Sacred Products & Spiritual Journeys 🌟
            </h2>
            
            <p style={{
              fontSize: '24px',
              color: '#92400e',
              marginBottom: '30px',
              fontWeight: '600'
            }}>
              Begin Your Transformation with Authentic Sacred Tools
            </p>
            
            <div style={{
              width: '250px',
              height: '8px',
              background: 'linear-gradient(90deg, #ea580c, #eab308, #dc2626, #ea580c)',
              margin: '0 auto',
              borderRadius: '4px',
              animation: 'shimmer 3s linear infinite',
              backgroundSize: '200% 100%'
            }}></div>
          </div>

          {/* Product Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '40px' 
          }}>
            {[
              { id: 'mala', icon: '📿', title: 'Tulsi/Rudraksha Mala', desc: '108-bead prayer mala for Japa meditation and mantra chanting. Connect with ancient wisdom through each sacred bead.', points: 50, level: 'Beginner', hasJourney: true, color: '#ea580c' },
              { id: 'puja', icon: '🙏', title: 'Sacred Puja Thali Set', desc: 'Complete brass thali set with diya, bell, incense holder for daily puja. Bring divine blessings to your home.', points: 75, level: 'Beginner', hasJourney: true, color: '#eab308' },
              { id: 'diyas', icon: '🕯️', title: 'Sacred Diyas Set', desc: 'Traditional terracotta oil lamps for Deepam lighting ritual. Illuminate your path with divine light.', points: 40, level: 'Beginner', hasJourney: true, color: '#f59e0b' },
              { id: 'agnihotra', icon: '🔥', title: 'Agnihotra Kit', desc: 'Copper pyramid fire offering kit for Vedic Agnihotra ritual. Purify your environment with sacred fire.', points: 100, level: 'Advanced', hasJourney: false, color: '#dc2626' },
              { id: 'incense', icon: '🌸', title: 'Incense & Dhoop Set', desc: 'Premium incense sticks and dhoop cones for meditation preparation. Create a sacred atmosphere.', points: 30, level: 'Beginner', hasJourney: false, color: '#f59e0b' },
              { id: 'yantra', icon: '⚡', title: 'Shri Yantra', desc: 'Sacred geometric yantra for placement, energization, and meditation. Harness cosmic energy.', points: 80, level: 'Intermediate', hasJourney: false, color: '#ea580c' }
            ].map((product, index) => (
              <div 
                key={index}
                onMouseEnter={() => setHoveredCard(index + 10)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ 
                  backgroundColor: 'white',
                  borderRadius: '30px',
                  overflow: 'hidden',
                  boxShadow: hoveredCard === index + 10 
                    ? `0 25px 60px ${product.color}50` 
                    : '0 10px 30px rgba(0, 0, 0, 0.15)',
                  border: `5px solid ${product.color}`,
                  transition: 'all 0.4s ease',
                  transform: hoveredCard === index + 10 ? 'translateY(-15px) scale(1.02)' : 'translateY(0) scale(1)'
                }}>
                <div style={{ 
                  height: '250px',
                  background: `linear-gradient(135deg, ${product.color}30, ${product.color}60)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '100px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative background pattern */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'repeating-linear-gradient(45deg, transparent 0px, transparent 20px, rgba(255, 255, 255, 0.1) 20px, rgba(255, 255, 255, 0.1) 40px)',
                    opacity: 0.5
                  }}></div>
                  <span style={{ 
                    position: 'relative', 
                    zIndex: 1,
                    animation: hoveredCard === index + 10 ? 'pulse 1s ease-in-out infinite' : 'none'
                  }}>{product.icon}</span>
                </div>
                
                <div style={{ padding: '35px' }}>
                  <h4 style={{ 
                    fontSize: '28px', 
                    fontWeight: 'bold', 
                    marginBottom: '15px',
                    color: product.color,
                    fontFamily: 'Georgia, serif'
                  }}>{product.title}</h4>
                  
                  <p style={{ 
                    color: '#4b5563', 
                    fontSize: '18px', 
                    marginBottom: '25px', 
                    lineHeight: '1.7',
                    fontWeight: '500'
                  }}>{product.desc}</p>
                  
                  <div style={{ marginBottom: '25px' }}>
                    <h5 style={{ 
                      fontWeight: 'bold', 
                      marginBottom: '12px',
                      fontSize: '20px',
                      color: '#1f2937'
                    }}>🌟 Spiritual Journey:</h5>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ color: '#eab308', marginRight: '8px', fontSize: '20px' }}>⭐</span>
                      <span style={{ fontSize: '16px', color: '#6b7280', fontWeight: '500' }}>Daily practice routine</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ color: '#eab308', marginRight: '8px', fontSize: '20px' }}>⭐</span>
                      <span style={{ fontSize: '16px', color: '#6b7280', fontWeight: '500' }}>Progressive spiritual growth</span>
                    </div>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    marginBottom: '25px',
                    gap: '15px',
                    flexWrap: 'wrap'
                  }}>
                    <span style={{ 
                      backgroundColor: `${product.color}20`, 
                      color: product.color, 
                      padding: '10px 20px', 
                      borderRadius: '20px', 
                      fontSize: '16px', 
                      fontWeight: 'bold',
                      border: `2px solid ${product.color}`
                    }}>
                      ✨ {product.points} Punya Points
                    </span>
                    <span style={{ 
                      backgroundColor: product.level === 'Beginner' ? '#dcfce7' : product.level === 'Intermediate' ? '#fef3c7' : '#fee2e2',
                      color: product.level === 'Beginner' ? '#166534' : product.level === 'Intermediate' ? '#92400e' : '#dc2626',
                      padding: '10px 20px', 
                      borderRadius: '20px', 
                      fontSize: '16px', 
                      fontWeight: 'bold',
                      border: `2px solid ${product.level === 'Beginner' ? '#166534' : product.level === 'Intermediate' ? '#92400e' : '#dc2626'}`
                    }}>
                      {product.level}
                    </span>
                  </div>

                  {product.hasJourney ? (
                    <button 
                      onClick={() => setCurrentJourney(product.id)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                        e.currentTarget.style.boxShadow = `0 10px 30px ${product.color}60`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = `0 6px 20px ${product.color}40`;
                      }}
                      style={{
                        width: '100%',
                        background: `linear-gradient(135deg, ${product.color}, ${product.color}dd)`,
                        color: 'white',
                        padding: '18px 30px',
                        border: 'none',
                        borderRadius: '20px',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: `0 6px 20px ${product.color}40`,
                        transition: 'all 0.3s ease',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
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
                        padding: '18px 30px',
                        border: '3px solid #d1d5db',
                        borderRadius: '20px',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        cursor: 'not-allowed',
                        opacity: 0.7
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

        {/* Decorative Bottom Pattern */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          height: '40px',
          background: 'repeating-linear-gradient(45deg, transparent 0px, transparent 10px, rgba(234, 88, 12, 0.1) 10px, rgba(234, 88, 12, 0.1) 20px)',
          zIndex: -1
        }}></div>
      </section>

      {/* CTA Section - Bold and Inviting */}
      <section style={{ 
        padding: '100px 30px',
        background: 'linear-gradient(135deg, #ea580c, #eab308, #dc2626)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1
        }}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                fontSize: `${Math.random() * 60 + 30}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 8 + 10}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`
              }}
            >
              {['🕉️', '🪷', '⚡', '✨'][i % 4]}
            </div>
          ))}
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '80px', marginBottom: '30px', animation: 'pulse 3s ease-in-out infinite' }}>🙏</div>
          
          <h2 style={{ 
            fontSize: '56px', 
            fontWeight: 'bold', 
            color: 'white', 
            marginBottom: '25px',
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            fontFamily: 'Georgia, serif',
            lineHeight: '1.3'
          }}>
            ✨ Ready to Begin Your Sacred Journey? ✨
          </h2>
          
          <p style={{ 
            fontSize: '28px', 
            color: '#fef3e2', 
            marginBottom: '50px',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
            fontWeight: '600',
            lineHeight: '1.5'
          }}>
            🌟 Join thousands of practitioners on their path to spiritual enlightenment 🌟
          </p>
          
          <button 
            onClick={() => setShowSignup(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.15) translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            }}
            style={{
              backgroundColor: 'white',
              color: '#ea580c',
              padding: '25px 60px',
              border: '5px solid #fbbf24',
              borderRadius: '25px',
              fontSize: '28px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.3s ease',
              animation: 'glow 3s ease-in-out infinite'
            }}
          >
            🚀 Get Started Now →
          </button>
        </div>
      </section>

      {/* Footer Section - Enhanced */}
      <section style={{ 
        padding: '60px 30px',
        background: 'linear-gradient(135deg, #1f2937, #374151)',
        borderTop: '8px solid #ea580c'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: window.innerWidth < 768 ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px'
          }}>
            <div>
              <h3 style={{ 
                color: 'white', 
                fontSize: '28px', 
                fontWeight: 'bold', 
                marginBottom: '12px',
                fontFamily: 'Georgia, serif'
              }}>🕉️ Join Our Sacred Community</h3>
              <p style={{ 
                color: '#d1d5db',
                fontSize: '20px',
                fontWeight: '500'
              }}>Connect with fellow practitioners on the dharmic path</p>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setShowSignup(true)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(234, 88, 12, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                style={{
                  backgroundColor: '#ea580c',
                  color: 'white',
                  padding: '16px 32px',
                  border: '3px solid #fbbf24',
                  borderRadius: '15px',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                👥 Sign Up
              </button>
              <button 
                onClick={() => setShowLogin(true)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#4b5563';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '16px 32px',
                  border: '3px solid #6b7280',
                  borderRadius: '15px',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                🔐 Sign In
              </button>
              <button 
                onClick={() => setShowEmployee(true)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#4b5563';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '16px 32px',
                  border: '3px solid #6b7280',
                  borderRadius: '15px',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                🛡️ Employee Login
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modals - Enhanced Design */}
      {showSignup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '30px',
            padding: '50px',
            maxWidth: '500px',
            width: '100%',
            border: '5px solid #ea580c',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '35px' }}>
              <div style={{ fontSize: '64px', marginBottom: '20px', animation: 'pulse 2s ease-in-out infinite' }}>🕉️</div>
              <h3 style={{ 
                fontSize: '36px', 
                fontWeight: 'bold', 
                marginBottom: '15px',
                color: '#ea580c',
                fontFamily: 'Georgia, serif'
              }}>Join Your Spiritual Journey</h3>
              <p style={{ 
                color: '#6b7280',
                fontSize: '20px',
                fontWeight: '500'
              }}>Create your account and begin your dharmic path</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="text"
                placeholder="Full Name"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                  color: 'white',
                  padding: '18px',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '22px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(234, 88, 12, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(234, 88, 12, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(234, 88, 12, 0.4)';
                }}
              >
                🚀 Create Account →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '25px' }}>
              <button
                onClick={() => setShowSignup(false)}
                style={{
                  background: 'none',
                  border: '2px solid #d1d5db',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '12px 30px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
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
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '30px',
            padding: '50px',
            maxWidth: '500px',
            width: '100%',
            border: '5px solid #ea580c',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '35px' }}>
              <div style={{ fontSize: '64px', marginBottom: '20px', animation: 'pulse 2s ease-in-out infinite' }}>🕉️</div>
              <h3 style={{ 
                fontSize: '36px', 
                fontWeight: 'bold', 
                marginBottom: '15px',
                color: '#ea580c',
                fontFamily: 'Georgia, serif'
              }}>Welcome Back</h3>
              <p style={{ 
                color: '#6b7280',
                fontSize: '20px',
                fontWeight: '500'
              }}>Continue your spiritual practice</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                  color: 'white',
                  padding: '18px',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '22px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(234, 88, 12, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(234, 88, 12, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(234, 88, 12, 0.4)';
                }}
              >
                🔐 Sign In →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '25px' }}>
              <button
                onClick={() => setShowLogin(false)}
                style={{
                  background: 'none',
                  border: '2px solid #d1d5db',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '12px 30px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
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
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
          backdropFilter: 'blur(5px)'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '30px',
            padding: '50px',
            maxWidth: '500px',
            width: '100%',
            border: '5px solid #ea580c',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '35px' }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛡️</div>
              <h3 style={{ 
                fontSize: '36px', 
                fontWeight: 'bold', 
                marginBottom: '15px',
                color: '#ea580c',
                fontFamily: 'Georgia, serif'
              }}>Employee Access</h3>
              <p style={{ 
                color: '#6b7280',
                fontSize: '20px',
                fontWeight: '500'
              }}>Access your admin dashboard</p>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="text"
                placeholder="Employee ID"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{
                  padding: '18px',
                  border: '3px solid #fed7aa',
                  borderRadius: '15px',
                  fontSize: '18px',
                  fontWeight: '500'
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                  color: 'white',
                  padding: '18px',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '22px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(234, 88, 12, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(234, 88, 12, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(234, 88, 12, 0.4)';
                }}
              >
                🛡️ Access Dashboard →
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '25px' }}>
              <button
                onClick={() => setShowEmployee(false)}
                style={{
                  background: 'none',
                  border: '2px solid #d1d5db',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '12px 30px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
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
