import { useState, useEffect } from 'react'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaFileAlt,
  FaAward
} from 'react-icons/fa'
import { heroRoles } from './hero.data'
import HeroTelemetryCard from './HeroTelemetryCard'
import './Hero.css'

function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentWord = heroRoles[currentRoleIndex]
    let timeout

    if (!isDeleting && charIndex <= currentWord.length) {
      setDisplayedText(currentWord.substring(0, charIndex))
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1)
      }, 45)
    } else if (!isDeleting && charIndex > currentWord.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && charIndex > 0) {
      setDisplayedText(currentWord.substring(0, charIndex))
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev - 1)
      }, 25)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % heroRoles.length)
      timeout = setTimeout(() => {
        setCharIndex(0)
      }, 350)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, currentRoleIndex])

  const scrollTo = (id) => {
    const elem = document.getElementById(id)
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="portfolio-hero">
      {/* Background ambient lighting */}
      <div className="hero-glow-mesh">
        <div className="glow-orb glow-top-left"></div>
        <div className="glow-orb glow-bottom-right"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Core Value Proposition */}
          <div className="hero-content">
            {/* Live Status Pill */}
            <div className="hero-status-badge">
              <span className="status-dot"></span>
              <span className="status-text">
                Available for Freelance Projects & IT Consultation
              </span>
            </div>

            {/* Main Greeting & Identity */}
            <div className="hero-intro">
              <span className="hero-eyebrow">Data Engineering, Full-Stack & DevOps</span>
              <h1 className="hero-title">
                Hi, I'm <span className="text-gradient">Luqman TRA</span>
              </h1>
            </div>

            {/* Dynamic Typewriter Role */}
            <div className="hero-role-wrapper">
              <span className="role-prefix">I am a</span>
              <span className="role-typewriter code-font">
                {displayedText}
                <span className="typewriter-cursor">|</span>
              </span>
            </div>

            {/* High-Impact Description */}
            <p className="hero-description">
              <strong>Data Engineer at PETRONAS</strong> with a degree in <strong>Cyber Security from UPTM</strong> and earlier experience in <strong>technical support</strong> and <strong>full-stack development</strong>. Alongside my focus in <strong>DevOps</strong> and <strong>Linux server infrastructure</strong> (including hospital blood bank system deployments and <strong>ESET, Checkmk, JumpServer</strong>), I build high-performance, secure web applications with <strong>Next.js, React, Laravel</strong>, and <strong>Docker</strong>.
            </p>

            {/* Call to Actions */}
            <div className="hero-cta-group">
              <button
                className="btn btn-primary hero-btn"
                onClick={() => scrollTo('pricing')}
              >
                <span>View Services & Pricing (MYR)</span>
                <FaArrowRight />
              </button>

              <button
                className="btn btn-secondary hero-btn"
                onClick={() => scrollTo('projects')}
              >
                <span>Explore Projects</span>
              </button>

              <a
                href="https://drive.google.com/file/d/1cz6mm-ChE5DdqSGheYWEP1LkTwuNu5P4/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-glow hero-btn resume-download-link"
              >
                <FaFileAlt />
                <span>Download CV</span>
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="hero-metrics-bar">
              <div className="metric-box">
                <span className="metric-number">5+</span>
                <span className="metric-label">Years IT & Dev Experience</span>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-box">
                <span className="metric-number">Enterprise</span>
                <span className="metric-label">Linux Server Architecture</span>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-box">
                <span className="metric-number">14x</span>
                <span className="metric-label">Verified Badges & Certifications</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="hero-social-row">
              <span className="social-label">Connect:</span>
              <div className="social-icons">
                <a
                  href="https://github.com/luqmantra1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  title="GitHub Profile"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/luqmantra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  title="LinkedIn Profile"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://www.credly.com/users/luqman-tra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  title="Credly Verified Credentials"
                >
                  <FaAward />
                </a>
                <a
                  href="mailto:luqmantra1@gmail.com"
                  className="social-btn"
                  title="Send Email"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: High-Tech Telemetry & Interactive Profile Card */}
          <HeroTelemetryCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
