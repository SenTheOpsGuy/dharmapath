import { useState, useEffect } from 'react';

interface JourneyStep {
  title: string;
  description: string;
  duration: string;
  benefits: string[];
  tips: string[];
}

interface JourneyPageProps {
  product: {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    price: string;
    originalPrice?: string;
    basePrice?: number;
    description: string;
    points: number;
    difficulty: string;
    category: string;
  };
  journey: {
    title: string;
    description: string;
    duration: string;
    steps: JourneyStep[];
    benefits: string[];
    testimonials: { name: string; quote: string; location: string }[];
  };
  onBack: () => void;
  formatPrice?: (usdPrice: number, showOriginal?: boolean) => any;
  currencyInfo?: {
    pricing: string;
    availableCurrencies: string[];
    changeCurrency: (currency: string) => void;
  };
}

export default function JourneyPage({ product, journey, onBack, formatPrice, currencyInfo }: JourneyPageProps) {
  const [showPurchase, setShowPurchase] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Fix scroll positioning to start at top when component loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const difficultyColor = {
    'Beginner': { bg: '#dcfce7', text: '#166534' },
    'Intermediate': { bg: '#fef3c7', text: '#92400e' },
    'Advanced': { bg: '#fee2e2', text: '#dc2626' }
  }[product.difficulty] || { bg: '#f3f4f6', text: '#374151' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fef7ed', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #fb923c 0%, #ea580c 50%, #dc2626 100%)',
        padding: '20px 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={onBack}
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ← Back
          </button>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <h1 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', margin: 0 }}>
              {journey.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 50%, #fb923c 100%)',
        padding: '80px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative background elements */}
        <div style={{ 
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          transform: 'rotate(45deg)'
        }}></div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            {/* Product Info */}
            <div>
              <div style={{ fontSize: '120px', marginBottom: '20px', textAlign: 'center' }}>{product.icon}</div>
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(255,255,255,0.5)'
              }}>
                <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px', color: '#1f2937' }}>
                  {product.title}
                </h2>
                <p style={{ fontSize: '18px', color: '#6b7280', marginBottom: '24px' }}>
                  {product.subtitle}
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <span style={{ 
                    fontSize: '36px', 
                    fontWeight: 'bold',
                    background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span style={{ 
                      fontSize: '20px', 
                      color: '#9ca3af', 
                      textDecoration: 'line-through' 
                    }}>
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <span style={{
                    backgroundColor: '#fed7aa',
                    color: '#ea580c',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {product.points} Punya Points
                  </span>
                  <span style={{
                    backgroundColor: difficultyColor.bg,
                    color: difficultyColor.text,
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {product.difficulty}
                  </span>
                  <span style={{
                    backgroundColor: '#e0f2fe',
                    color: '#0277bd',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {journey.duration}
                  </span>
                </div>

                <button 
                  onClick={() => setShowPurchase(true)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                    color: 'white',
                    padding: '16px 32px',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 8px 16px -4px rgba(234, 88, 12, 0.4)',
                    transform: 'translateY(0)',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 12px 20px -4px rgba(234, 88, 12, 0.5)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 16px -4px rgba(234, 88, 12, 0.4)';
                  }}
                >
                  🛒 Purchase Sacred {product.title} →
                </button>
              </div>
            </div>

            {/* Journey Overview */}
            <div>
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                border: '2px solid rgba(234, 88, 12, 0.2)'
              }}>
                <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>
                  Your Sacred Journey
                </h3>
                <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '24px', lineHeight: 1.6 }}>
                  {journey.description}
                </p>

                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px', color: '#1f2937' }}>
                    🌟 Journey Benefits:
                  </h4>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {journey.benefits.slice(0, 4).map((benefit, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: '#10b981', fontSize: '16px' }}>✓</span>
                        <span style={{ color: '#374151', fontSize: '14px', lineHeight: 1.5 }}>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #fef3c7, #fed7aa)',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '2px solid #f59e0b'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>🕉️</div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#92400e' }}>
                      Join {Math.floor(Math.random() * 5000 + 1000)}+ practitioners on this sacred path
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Steps */}
      <section style={{ padding: '80px 20px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>
              🚀 Your Spiritual Journey Map
            </h2>
            <p style={{ fontSize: '20px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
              Follow these sacred steps to transform your daily practice and connect with ancient wisdom
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Journey Line */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              bottom: '0',
              width: '4px',
              background: 'linear-gradient(180deg, #ea580c, #dc2626)',
              transform: 'translateX(-50%)',
              zIndex: 0
            }}></div>

            {journey.steps.map((step, index) => (
              <div key={index} style={{ 
                display: 'flex',
                alignItems: 'center',
                marginBottom: index === journey.steps.length - 1 ? '0' : '80px',
                position: 'relative'
              }}>
                {/* Step Number */}
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '60px',
                  height: '60px',
                  backgroundColor: '#ea580c',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: 'white',
                  border: '4px solid white',
                  boxShadow: '0 8px 16px -4px rgba(234, 88, 12, 0.4)',
                  zIndex: 2
                }}>
                  {index + 1}
                </div>

                {/* Step Content */}
                <div style={{
                  width: index % 2 === 0 ? '45%' : 'auto',
                  marginLeft: index % 2 === 0 ? '0' : 'auto',
                  marginRight: index % 2 === 0 ? 'auto' : '0',
                  textAlign: index % 2 === 0 ? 'right' : 'left',
                  position: 'relative',
                  zIndex: 3
                }}>
                  <div style={{
                    backgroundColor: '#fef7ed',
                    borderRadius: '20px',
                    padding: '32px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    border: '2px solid #fed7aa',
                    position: 'relative'
                  }}>
                    {/* Arrow */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      [index % 2 === 0 ? 'right' : 'left']: '-12px',
                      transform: 'translateY(-50%)',
                      width: '0',
                      height: '0',
                      borderTop: '12px solid transparent',
                      borderBottom: '12px solid transparent',
                      [index % 2 === 0 ? 'borderLeft' : 'borderRight']: '12px solid #fed7aa'
                    }}></div>

                    <div style={{ marginBottom: '8px' }}>
                      <span style={{
                        backgroundColor: '#ea580c',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {step.duration}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
                      {step.title}
                    </h3>
                    
                    <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '20px', lineHeight: 1.6 }}>
                      {step.description}
                    </p>

                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#1f2937' }}>
                        ✨ Benefits:
                      </h4>
                      <div style={{ display: 'grid', gap: '4px' }}>
                        {step.benefits.map((benefit, benefitIndex) => (
                          <div key={benefitIndex} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#f59e0b', fontSize: '14px' }}>⭐</span>
                            <span style={{ color: '#374151', fontSize: '14px' }}>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: '#1f2937' }}>
                        💡 Sacred Tips:
                      </h4>
                      <div style={{ display: 'grid', gap: '4px' }}>
                        {step.tips.map((tip, tipIndex) => (
                          <div key={tipIndex} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#10b981', fontSize: '14px' }}>💎</span>
                            <span style={{ color: '#374151', fontSize: '14px', fontStyle: 'italic' }}>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ 
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #fef3e2 0%, #fed7aa 100%)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>
              🙏 Sacred Testimonials
            </h2>
            <p style={{ fontSize: '18px', color: '#6b7280' }}>
              Hear from fellow practitioners who have transformed their lives
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px' 
          }}>
            {journey.testimonials.map((testimonial, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                border: '2px solid rgba(234, 88, 12, 0.1)',
                position: 'relative'
              }}>
                <div style={{ fontSize: '48px', color: '#ea580c', marginBottom: '16px' }}>"</div>
                <p style={{ 
                  fontSize: '16px', 
                  color: '#374151', 
                  marginBottom: '20px', 
                  lineHeight: 1.6,
                  fontStyle: 'italic'
                }}>
                  {testimonial.quote}
                </p>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937' }}>
                    {testimonial.name}
                  </div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    {testimonial.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ 
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #ea580c 0%, #dc2626 100%)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>🕉️</div>
          <h2 style={{ fontSize: '40px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
            Ready to Begin Your {product.title} Journey?
          </h2>
          <p style={{ fontSize: '20px', color: '#fed7aa', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Join thousands of practitioners who have transformed their spiritual practice with {product.title}
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setShowPurchase(true)}
              style={{
                background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                color: '#92400e',
                padding: '20px 40px',
                border: 'none',
                borderRadius: '16px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 10px 20px -5px rgba(245, 158, 11, 0.4)',
                minWidth: '250px'
              }}
            >
              🛒 Purchase Now - {product.price}
            </button>
            <button 
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                padding: '20px 40px',
                border: '2px solid white',
                borderRadius: '16px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                minWidth: '200px'
              }}
            >
              📞 Ask Questions
            </button>
          </div>

          <div style={{ 
            marginTop: '40px',
            padding: '20px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <p style={{ color: 'white', fontSize: '14px', margin: 0 }}>
              ✨ Free shipping on orders over $75 • 30-day satisfaction guarantee • Blessed by authentic practitioners
            </p>
          </div>
        </div>
      </section>

      {/* Floating CTA Widget */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 999,
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '20px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
        border: '3px solid #ea580c',
        maxWidth: '320px',
        animation: 'float 3s ease-in-out infinite'
      }}>
        <style>
          {`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }
          `}
        </style>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ fontSize: '32px' }}>{product.icon}</div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937' }}>{product.title}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ea580c' }}>{product.price}</div>
          </div>
        </div>
        
        <button 
          onClick={() => setShowPurchase(true)}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #ea580c, #dc2626)',
            color: 'white',
            padding: '14px 20px',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 8px 16px -4px rgba(234, 88, 12, 0.4)',
            transform: 'translateY(0)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 20px -4px rgba(234, 88, 12, 0.6)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 16px -4px rgba(234, 88, 12, 0.4)';
          }}
        >
          🛒 Begin Sacred Journey
        </button>
        
        <div style={{ 
          textAlign: 'center', 
          marginTop: '12px', 
          fontSize: '12px', 
          color: '#6b7280' 
        }}>
          ✨ Free shipping over $75
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchase && (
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
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '40px',
            maxWidth: '500px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>{product.icon}</div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>Complete Your Purchase</h3>
              <p style={{ color: '#6b7280' }}>Secure your sacred {product.title} today</p>
            </div>

            <div style={{ 
              backgroundColor: '#fef7ed',
              padding: '24px',
              borderRadius: '12px',
              marginBottom: '32px',
              border: '2px solid #fed7aa'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600' }}>{product.title}</span>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#ea580c' }}>{product.price}</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <label style={{ fontSize: '16px', fontWeight: '500' }}>Quantity:</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{
                      backgroundColor: '#ea580c',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      width: '32px',
                      height: '32px',
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  <span style={{ fontSize: '16px', fontWeight: 'bold', minWidth: '32px', textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    style={{
                      backgroundColor: '#ea580c',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      width: '32px',
                      height: '32px',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #d1d5db', paddingTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
                  <span>Total:</span>
                  <span style={{ color: '#ea580c' }}>
                    {formatPrice && product.basePrice 
                      ? formatPrice(product.basePrice * quantity).currentPrice
                      : `${product.price.replace(/[\d,\.]+/, (match) => (parseFloat(match.replace(',', '')) * quantity).toLocaleString())}`
                    }
                  </span>
                </div>
              </div>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
              <input
                type="email"
                placeholder="Email Address"
                style={{
                  padding: '16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px'
                }}
              />
              <input
                type="text"
                placeholder="Full Name"
                style={{
                  padding: '16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px'
                }}
              />
              <input
                type="text"
                placeholder="Shipping Address"
                style={{
                  padding: '16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px'
                }}
              />
            </form>

            <div style={{ display: 'flex', gap: '16px' }}>
              <button
                onClick={() => setShowPurchase(false)}
                style={{
                  flex: 1,
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  padding: '16px',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  flex: 2,
                  background: 'linear-gradient(135deg, #ea580c, #dc2626)',
                  color: 'white',
                  padding: '16px',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                🔐 Complete Sacred Purchase
              </button>
            </div>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p style={{ fontSize: '12px', color: '#6b7280' }}>
                🔒 Secure checkout • 30-day guarantee • Blessed packaging
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}