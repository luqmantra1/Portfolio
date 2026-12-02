import { FaGraduationCap, FaAward, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa'
import { educationList, certifications } from './education.data'
import CertificationCard from './CertificationCard'
import './Education.css'

function Education() {
  return (
    <section id="education" className="portfolio-education">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill">
            <FaGraduationCap />
            <span>Academic & Professional Credentials</span>
          </div>
          <h2 className="section-title">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Formal Cyber Security & Computer Science education backed by globally recognized industry certifications.
          </p>
        </div>

        {/* Education Degree Grid */}
        <div className="education-grid">
          {educationList.map((edu, index) => (
            <div key={index} className="edu-card glass-panel">
              <div className="edu-card-top">
                <div className="edu-icon-badge">
                  <FaGraduationCap />
                </div>
                <div className="edu-meta-top">
                  <span className="edu-period-pill">{edu.period}</span>
                  <span className="edu-cgpa-pill">{edu.cgpa}</span>
                </div>
              </div>

              <div className="edu-content">
                <h3 className="edu-degree-title">{edu.degree}</h3>
                {edu.major && <div className="edu-major-tag">{edu.major}</div>}
                <div className="edu-institution-name">{edu.institution}</div>

                <div className="edu-highlights-box">
                  <span className="highlights-label">Academic Highlights:</span>
                  <ul className="highlights-list">
                    {edu.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="highlight-item">
                        <FaCheckCircle className="check-icon" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Showcase Header */}
        <div className="certs-section-heading">
          <div className="certs-heading-left">
            <div className="certs-icon-box">
              <FaAward />
            </div>
            <div>
              <h3 className="certs-title">Industry Certifications</h3>
              <p className="certs-subtitle">Verified credentials in Networking, Cloud Architecture, and Endpoint Security</p>
            </div>
          </div>
          <a
            href="https://www.credly.com/users/luqman-tra"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-glow view-all-credly-btn"
          >
            <span>View All Badges on Credly</span>
            <FaExternalLinkAlt />
          </a>
        </div>

        {/* Certifications Cards Grid */}
        <div className="certs-grid">
          {certifications.map((cert, cIdx) => (
            <CertificationCard key={cIdx} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
