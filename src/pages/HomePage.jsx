import React, { useState } from 'react'
import '../styles/HomePage.css'

export default function HomePage({ onNavigate, user, setUser }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  const features = [
    { id: 1, title: 'Lightning Fast', description: 'Ultra-fast performance' },
    { id: 2, title: 'Secure', description: 'Enterprise-grade security' },
    { id: 3, title: 'Scalable', description: 'Grows with your business' },
    { id: 4, title: 'Support', description: '24/7 customer support' },
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to TechFlow</h1>
          <p>Innovative solutions for modern businesses</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => onNavigate('services')}>
              Explore Services
            </button>
            <button className="btn-secondary" onClick={() => onNavigate('products')}>
              View Products
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose TechFlow?</h2>
        <div className="features-grid">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="feature-card"
              onMouseEnter={() => setHoveredCard(feature.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                transform: hoveredCard === feature.id ? 'translateY(-10px)' : 'translateY(0)',
              }}
            >
              <div className="feature-icon">
                {feature.id === 1 && '⚡'}
                {feature.id === 2 && '🔒'}
                {feature.id === 3 && '📈'}
                {feature.id === 4 && '🎧'}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Stay Updated</h2>
        <p>Subscribe to get the latest updates and offers</p>
        <form onSubmit={handleSubscribe} className="subscribe-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            id="email-input"
          />
          <button type="submit" className="btn-subscribe">Subscribe</button>
        </form>
        {subscribed && <p className="success-message">✓ Thank you for subscribing!</p>}
      </section>

      <section className="stats">
        <div className="stat">
          <h3>10K+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat">
          <h3>99.9%</h3>
          <p>Uptime</p>
        </div>
        <div className="stat">
          <h3>50M+</h3>
          <p>Transactions</p>
        </div>
        <div className="stat">
          <h3>24/7</h3>
          <p>Support</p>
        </div>
      </section>
    </div>
  )
}
