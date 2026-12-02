import { FaServer, FaShieldAlt, FaAward } from 'react-icons/fa'
import { SiDocker, SiLinux, SiReact, SiLaravel } from 'react-icons/si'
import avatarImg from '../../assets/images/avatar.jpg'
import './HeroTelemetryCard.css'

function HeroTelemetryCard() {
  return (
    <div className="hero-visual">
      <div className="profile-telemetry-card glass-panel">
        {/* Card Header with Status Lights */}
        <div className="telemetry-header">
          <div className="terminal-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="telemetry-title code-font">
            <FaServer className="server-icon" />
            <span>system.status // active</span>
          </div>
          <div className="telemetry-badge">
            <FaShieldAlt className="shield-icon" /> Hardened
          </div>
        </div>

        {/* Profile Image & Identification Section */}
        <div className="profile-visual-wrapper">
          <div className="profile-image-frame">
            <img
              src={avatarImg}
              alt="Luqman TRA - Data Engineer"
              className="hero-avatar-photo"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = '/luqman-avatar.jpg'
              }}
            />
            <div className="avatar-glowing-ring"></div>
          </div>

          <div className="profile-info-compact">
            <h3 className="profile-compact-name">Luqman TRA</h3>
            <p className="profile-compact-role">
              Data Engineer <br />
              <span className="company-tag">PETRONAS</span>
            </p>
            <div className="profile-compact-location">
              <span className="location-dot"></span> Kuala Lumpur, Malaysia
            </div>
          </div>
        </div>

        {/* Live Infrastructure Metrics Grid */}
        <div className="telemetry-metrics-grid">
          <div className="tele-item primary-stack-item">
            <span className="tele-label">Primary Stack</span>
            <div className="tele-stack-badges">
              <span className="stack-pill pill-linux">
                <SiLinux className="pill-icon" /> Linux
              </span>
              <span className="stack-pill pill-laravel">
                <SiLaravel className="pill-icon" /> Laravel
              </span>
              <span className="stack-pill pill-react">
                <SiReact className="pill-icon" /> React
              </span>
              <span className="stack-pill pill-docker">
                <SiDocker className="pill-icon" /> Docker
              </span>
            </div>
          </div>

          <div className="tele-item">
            <span className="tele-label">Availability</span>
            <span className="tele-val status-available">
              <span className="status-dot"></span> Open for Freelance
            </span>
          </div>

          <div className="tele-item">
            <span className="tele-label">Enterprise Focus</span>
            <span className="tele-val">PDN Blood Bank (KKM)</span>
          </div>

          <div className="tele-item">
            <span className="tele-label">Security & SIEM</span>
            <span className="tele-val status-active">ESET + Checkmk</span>
          </div>
        </div>

        {/* Certifications Showcase Badges */}
        <div className="telemetry-cert-row">
          <div className="cert-pill" title="Cisco CCNA">
            <FaAward className="cert-pill-icon" /> CCNA
          </div>
          <div className="cert-pill" title="CompTIA Cloud+">
            <FaAward className="cert-pill-icon" /> CompTIA Cloud+
          </div>
          <div className="cert-pill" title="ESET Certified Engineer">
            <FaShieldAlt className="cert-pill-icon" /> ESET Certified
          </div>
        </div>

        {/* Interactive Terminal Snippet */}
        <div className="telemetry-terminal-box code-font">
          <div className="term-line">
            <span className="term-user">luqman@cloud-core</span>
            <span className="term-colon">:</span>
            <span className="term-path">~</span>
            <span className="term-dollar">$</span>
            <span className="term-cmd">systemctl status enterprise-services</span>
          </div>
          <div className="term-line output success">
            ● enterprise-services.service - Active (running) [99.98% Uptime]
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroTelemetryCard
