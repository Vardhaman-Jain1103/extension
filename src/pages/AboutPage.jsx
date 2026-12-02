import React, { useState } from 'react'
import '../styles/AboutPage.css'

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('mission')

  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', emoji: '👩‍💼' },
    { name: 'Mike Chen', role: 'CTO', emoji: '👨‍💻' },
    { name: 'Emma Davis', role: 'Head of Design', emoji: '👩‍🎨' },
    { name: 'Alex Rodriguez', role: 'VP of Sales', emoji: '👨‍💼' },
  ]

  const timeline = [
    { year: '2018', event: 'Company founded with a vision' },
    { year: '2019', event: 'Launched first product' },
    { year: '2020', event: 'Reached 1,000 customers' },
    { year: '2021', event: 'Series A funding' },
    { year: '2022', event: 'Expanded to 50+ employees' },
    { year: '2023', event: 'International expansion' },
    { year: '2024', event: 'Launched new platform' },
  ]

  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About TechFlow</h1>
        <p>Building innovative solutions since 2018</p>
      </section>

      <section className="about-content">
        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'mission' ? 'active' : ''}`}
            onClick={() => setActiveTab('mission')}
          >
            Our Mission
          </button>
          <button
            className={`tab-button ${activeTab === 'values' ? 'active' : ''}`}
            onClick={() => setActiveTab('values')}
          >
            Our Values
          </button>
          <button
            className={`tab-button ${activeTab === 'team' ? 'active' : ''}`}
            onClick={() => setActiveTab('team')}
          >
            Team
          </button>
          <button
            className={`tab-button ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
          >
            Timeline
          </button>
        </div>

        {activeTab === 'mission' && (
          <div className="tab-content">
            <h2>Our Mission</h2>
            <p>
              At TechFlow, we believe that technology should empower businesses to achieve their goals.
              Our mission is to provide innovative, reliable, and affordable solutions that help companies
              grow and succeed in the digital age.
            </p>
            <p>
              We're committed to excellence, continuous improvement, and putting our customers first.
              Every product we build, every service we offer, and every interaction we have is guided
              by this core mission.
            </p>
          </div>
        )}

        {activeTab === 'values' && (
          <div className="tab-content">
            <h2>Our Core Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>🤝 Customer First</h3>
                <p>We prioritize our customers' needs and success above all else.</p>
              </div>
              <div className="value-item">
                <h3>💡 Innovation</h3>
                <p>We constantly push boundaries and explore new possibilities.</p>
              </div>
              <div className="value-item">
                <h3>🔒 Trust</h3>
                <p>We build relationships based on honesty and integrity.</p>
              </div>
              <div className="value-item">
                <h3>🚀 Excellence</h3>
                <p>We strive for excellence in everything we do.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="tab-content">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              {team.map((member, idx) => (
                <div key={idx} className="team-member">
                  <div className="member-avatar">{member.emoji}</div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="tab-content">
            <h2>Our Journey</h2>
            <div className="timeline">
              {timeline.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-date">{item.year}</div>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">{item.event}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="partners">
        <h2>Trusted by Industry Leaders</h2>
        <div className="partners-grid">
          <div className="partner-logo">TechCorp</div>
          <div className="partner-logo">CloudSys</div>
          <div className="partner-logo">DataFlow</div>
          <div className="partner-logo">SecureNet</div>
        </div>
      </section>
    </div>
  )
}
