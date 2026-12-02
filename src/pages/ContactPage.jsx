import React, { useState } from 'react'
import '../styles/ContactPage.css'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [contactType, setContactType] = useState('general')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you. Send us a message!</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>123 Tech Street</p>
            <p>San Francisco, CA 94105</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>Main: (555) 123-4567</p>
            <p>Support: (555) 123-4568</p>
          </div>

          <div className="info-card">
            <h3>✉️ Email</h3>
            <p>General: info@techflow.com</p>
            <p>Support: support@techflow.com</p>
          </div>

          <div className="info-card">
            <h3>🕐 Hours</h3>
            <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
            <p>Weekend: Available via chat</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-type">Contact Type</label>
            <select
              id="contact-type"
              value={contactType}
              onChange={(e) => setContactType(e.target.value)}
            >
              <option value="general">General Inquiry</option>
              <option value="support">Support</option>
              <option value="sales">Sales</option>
              <option value="partnership">Partnership</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="How can we help?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Please tell us more..."
              rows="6"
            />
          </div>

          <button type="submit" className="btn-send">Send Message</button>

          {submitted && (
            <p className="success-message">✓ Thank you! We'll get back to you soon.</p>
          )}
        </form>
      </section>

      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-items">
          <details className="faq-item">
            <summary>What are your support hours?</summary>
            <p>We provide 24/7 support for all customers. Response times vary by plan.</p>
          </details>
          <details className="faq-item">
            <summary>How quickly will I get a response?</summary>
            <p>Premium customers receive responses within 1 hour. Standard support within 24 hours.</p>
          </details>
          <details className="faq-item">
            <summary>Do you offer phone support?</summary>
            <p>Yes! Phone support is available for premium customers. Contact us for details.</p>
          </details>
          <details className="faq-item">
            <summary>Can I schedule a demo?</summary>
            <p>Absolutely! Contact our sales team to schedule a personalized demo.</p>
          </details>
        </div>
      </section>
    </div>
  )
}
