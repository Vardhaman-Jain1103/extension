import React, { useState } from 'react'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)

  const pages = {
    home: { name: 'Home', component: HomePage },
    services: { name: 'Services', component: ServicesPage },
    products: { name: 'Products', component: ProductsPage },
    about: { name: 'About', component: AboutPage },
    contact: { name: 'Contact', component: ContactPage },
    dashboard: { name: 'Dashboard', component: DashboardPage },
  }

  const ActiveComponent = pages[currentPage].component

  const handleLogout = () => {
    setUser(null)
    setCurrentPage('home')
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-container">
          <div className="logo" onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}>
            🚀 TechFlow
          </div>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            ☰
          </button>

          <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
            {Object.entries(pages).map(([key, page]) => (
              <button
                key={key}
                className={`nav-link ${currentPage === key ? 'active' : ''}`}
                onClick={() => { setCurrentPage(key); setIsMenuOpen(false); }}
              >
                {page.name}
              </button>
            ))}
          </nav>

          <div className="user-section">
            {user ? (
              <div className="user-menu">
                <span className="user-name">👤 {user.name}</span>
                <button className="btn-logout" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <button
                className="btn-login"
                onClick={() => setUser({ name: 'John Doe' })}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <ActiveComponent onNavigate={setCurrentPage} user={user} setUser={setUser} />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About TechFlow</h4>
            <p>Innovative solutions for modern businesses</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('services'); }}>Services</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('products'); }}>Products</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@techflow.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" onClick={(e) => e.preventDefault()}>Twitter</a>
              <a href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
              <a href="#" onClick={(e) => e.preventDefault()}>GitHub</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 TechFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
