import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuresRef = useRef(null);
  const whyRef = useRef(null);

  const features = [
    {
      id: 1,
      title: 'What Can I Cook?',
      icon: '🥘',
      description: 'Find recipes based on what you have',
      path: '/cook-now',
      color: '#FF6B35'
    },
    {
      id: 2,
      title: 'Quick Cooking',
      icon: '⚡',
      description: 'Fast recipes for busy times',
      path: '/quick-cook',
      color: '#4ECDC4'
    },
    {
      id: 3,
      title: 'Mood-Based',
      icon: '😊',
      description: 'Cook based on how you feel',
      path: '/mood-cook',
      color: '#95E1D3'
    },
    {
      id: 4,
      title: 'Fix My Dish',
      icon: '🔧',
      description: 'Rescue failed cooking attempts',
      path: '/fix-dish',
      color: '#F38181'
    },
    {
      id: 5,
      title: 'Hostel Mode',
      icon: '🎒',
      description: 'Cook with limited resources',
      path: '/hostel-mode',
      color: '#A8E6CF'
    },
    {
      id: 6,
      title: 'Recipe Remix',
      icon: '🎨',
      description: 'Creative recipe variations',
      path: '/remix',
      color: '#FFD93D'
    }
  ];

  // Scroll-triggered animation for feature cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const cards = featuresRef.current?.querySelectorAll('.feature-card');
    cards?.forEach((card, index) => {
      card.style.transitionDelay = `${index * 0.1}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToWhy = () => {
    whyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="container">
          <h1 className="hero-title">🍳 Pocket Chef</h1>
          <p className="hero-subtitle">Your Smart Cooking Assistant</p>
          <p className="hero-description">
            Minimal. Practical. Decision-based cooking for students, bachelors & busy people.
          </p>
          <div className="hero-actions">
            <button className="hero-cta" onClick={scrollToFeatures}>
              Explore Features
            </button>
            <button className="hero-cta hero-cta-alt" onClick={scrollToWhy}>
              Why Pocket Chef
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>6</strong>
              <span>Decision Flows</span>
            </div>
            <div className="hero-stat">
              <strong>10+</strong>
              <span>Cook Methods</span>
            </div>
            <div className="hero-stat">
              <strong>Fast</strong>
              <span>2-Click Suggestions</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What would you like to do?</h2>
          <p className="section-subtitle">Choose a feature to get started</p>
        </div>
        <div className="features-grid" ref={featuresRef}>
          {features.map((feature) => (
            <Link 
              key={feature.id} 
              to={feature.path} 
              className="feature-card card"
              style={{ '--card-accent': feature.color }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <span className="feature-arrow">→</span>
            </Link>
          ))}
        </div>

        <div className="professional-strip" ref={whyRef}>
          <h3>Built Like A Real Product Experience</h3>
          <div className="strip-grid">
            <article>
              <h4>Smart Decision Flows</h4>
              <p>Each tool asks only what matters, so users get recipe output quickly without long forms.</p>
            </article>
            <article>
              <h4>Practical For Real Life</h4>
              <p>Hostel, time, mood, and failed dish rescue workflows solve daily cooking problems, not demo cases.</p>
            </article>
            <article>
              <h4>End-to-End Cooking Journey</h4>
              <p>From idea to step-by-step mode with timer and favorites, the product feels complete and reusable.</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
