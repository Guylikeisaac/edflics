import { useState, useEffect } from 'react'
import './App.css'
import VideoLoader from './VideoLoader'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleVideoComplete = () => {
    setShowContent(true)
    setIsVisible(true)
  }

  return (
    <>
      <VideoLoader onComplete={handleVideoComplete} />
      {showContent && (
        <div className="app">
          {/* Navigation */}
          <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-text">Edflics</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#get-started" className="cta-button">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
          <div className="gradient-orb orb-2" style={{ transform: `translateY(${scrollY * 0.3}px)` }}></div>
        </div>
        <div className={`hero-content ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-title">
            <span className="title-line">Study Smarter,</span>
            <span className="title-line">Learn Better</span>
          </h1>
          <p className="hero-subtitle">
            The premier platform for USA students to study, connect with expert tutors, 
            and achieve academic excellence.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Find a Tutor</button>
            <button className="btn-secondary">Start Learning</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Edflics?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Comprehensive Study Resources</h3>
              <p>Access a vast library of study materials, practice tests, and learning resources tailored for USA students.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Expert Tutors</h3>
              <p>Connect with qualified tutors across all subjects. Find the perfect match for your learning style and goals.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized Learning</h3>
              <p>Get customized study plans and learning paths designed to help you achieve your academic objectives.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Flexible Scheduling</h3>
              <p>Study at your own pace with flexible scheduling options that fit your busy student life.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Progress Tracking</h3>
              <p>Monitor your academic progress with detailed analytics and insights to stay on track.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Community Support</h3>
              <p>Join a vibrant community of students and educators working together towards success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Sign Up</h3>
              <p>Create your free account in minutes. Tell us about your academic goals and subjects you need help with.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Find Your Tutor</h3>
              <p>Browse through our network of expert tutors. Filter by subject, availability, and teaching style.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Start Learning</h3>
              <p>Begin your learning journey with personalized sessions, study materials, and continuous support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="get-started" className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Learning Experience?</h2>
          <p>Join thousands of USA students who are already achieving their academic goals with Edflics.</p>
          <button className="btn-primary large">Get Started Today</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Edflics</h3>
              <p>Empowering USA students to excel academically.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#get-started">Get Started</a>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact Us</a>
                <a href="#">FAQs</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Edflics. All rights reserved.</p>
          </div>
        </div>
      </footer>
        </div>
      )}
    </>
  )
}

export default App

