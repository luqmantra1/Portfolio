import { FaTimes, FaFileAlt, FaRocket } from 'react-icons/fa'
import './NavMobileDrawer.css'

function NavMobileDrawer({ isOpen, onClose, navItems, activeSection, scrollToSection, onNavigateToResume }) {
  return (
    <div
      className={`mobile-drawer-backdrop ${isOpen ? 'open' : ''}`}
      onClick={onClose}
    >
      <div
        className="mobile-drawer-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mobile-drawer-header">
          <div className="drawer-brand-info">
            <span className="drawer-name">Luqman TRA</span>
            <span className="drawer-role">● Available for Freelance & IT</span>
          </div>
          <button
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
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

        <div className="mobile-drawer-actions">
          <button
            className="btn btn-secondary mobile-action-btn"
            onClick={() => {
              onClose()
              onNavigateToResume()
            }}
          >
            <FaFileAlt /> View Detailed Resume
          </button>
          <button
            className="btn btn-primary mobile-action-btn"
            onClick={() => {
              onClose()
              scrollToSection('pricing')
            }}
          >
            <FaRocket /> Services & Pricing
          </button>
        </div>
      </div>
    </div>
  )
}

export default NavMobileDrawer
