import React, { useState } from 'react'
import '../styles/ServicesPage.css'

export default function ServicesPage({ onNavigate }) {
  const [selectedService, setSelectedService] = useState(null)
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', service: '', date: '' })
  const [bookingSubmitted, setBookingSubmitted] = useState(false)

  const services = [
    {
      id: 1,
      name: 'Cloud Migration',
      price: '$2,999',
      description: 'Seamless migration to cloud infrastructure',
      features: ['Data transfer', 'Setup & config', 'Training'],
      icon: '☁️',
    },
    {
      id: 2,
      name: 'API Development',
      price: '$1,999',
      description: 'Custom API development for your needs',
      features: ['Architecture', 'Development', 'Testing'],
      icon: '🔗',
    },
    {
      id: 3,
      name: 'Consulting',
      price: '$999/hr',
      description: 'Expert technical consulting',
      features: ['Analysis', 'Strategy', 'Implementation'],
      icon: '💡',
    },
    {
      id: 4,
      name: 'Support',
      price: '$499/mo',
      description: 'Premium 24/7 support package',
      features: ['Priority support', 'SLA', 'Dedicated team'],
      icon: '🎧',
    },
  ]

  const handleBookService = (serviceId) => {
    setSelectedService(serviceId)
    setBookingForm({ ...bookingForm, service: services.find(s => s.id === serviceId).name })
  }

  const handleSubmitBooking = (e) => {
    e.preventDefault()
    setBookingSubmitted(true)
    setTimeout(() => {
      setBookingSubmitted(false)
      setSelectedService(null)
      setBookingForm({ name: '', email: '', service: '', date: '' })
    }, 2000)
  }

  return (
    <div className="services-page">
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>Professional solutions tailored to your business needs</p>
      </section>

      <section className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <p className="service-price">{service.price}</p>
            <p className="service-description">{service.description}</p>
            <ul className="service-features">
              {service.features.map((feature, idx) => (
                <li key={idx}>✓ {feature}</li>
              ))}
            </ul>
            <button
              className="btn-book"
              onClick={() => handleBookService(service.id)}
              id={`book-service-${service.id}`}
            >
              Learn More
            </button>
          </div>
        ))}
      </section>

      {selectedService && (
        <div className="booking-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedService(null)}>×</button>
            <h2>Book {bookingForm.service}</h2>
            <form onSubmit={handleSubmitBooking}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                  required
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input
                  id="date"
                  type="date"
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn-submit">Confirm Booking</button>
            </form>
            {bookingSubmitted && (
              <p className="success-message">✓ Booking confirmed! We'll contact you soon.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
