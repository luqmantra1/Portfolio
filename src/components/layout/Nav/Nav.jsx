import { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaFileAlt, FaRocket } from 'react-icons/fa'
import avatarImg from '../../../assets/images/avatar.jpg'
import { navItems } from './nav.data'
import NavMobileDrawer from './NavMobileDrawer'
import './Nav.css'

function Nav({ activeSection, onNavigateToResume }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <>
      <header className={`portfolio-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          {/* Logo / Brand Identity */}
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('home')
            }}
          >
            <div className="brand-avatar-box">
              <img
                src={avatarImg}
                alt="Luqman TRA"
                className="brand-avatar-img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = '/luqman-avatar.jpg'
                }}
              />
            </div>
            <div className="brand-text">
              <span className="brand-name">
                Luqman <span className="brand-name-accent">TRA</span>
              </span>
              <div className="brand-status">
                <span className="status-pulse-dot"></span>
                <span className="status-label">Available for Hire</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.id} className="nav-item">
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions: Resume Switch & Hire Me */}
          <div className="nav-actions">
            <button
              className="action-btn resume-toggle-btn"
              onClick={onNavigateToResume}
              title="Switch to Full Resume Document View"
            >
              <FaFileAlt className="btn-icon" />
              <span>Resume</span>
            </button>

            <button
              className="action-btn hire-cta-btn"
              onClick={() => scrollToSection('pricing')}
              title="View Freelance Services & Quotation"
            >
              <FaRocket className="btn-icon" />
              <span>Get Quotation</span>
            </button>

            {/* Mobile Toggle Button */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <NavMobileDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navItems={navItems}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        onNavigateToResume={onNavigateToResume}
      />
    </>
  )
}

export default Nav
