import { FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa'

function ExperienceCard({ exp }) {
  const Icon = exp.icon

  return (
    <div className={`experience-card glass-panel ${exp.isCurrent ? 'current-role-highlight' : ''}`}>
      {/* Card Header */}
      <div className="exp-card-header">
        <div className="exp-icon-box">
          <Icon />
        </div>
        <div className="exp-headline">
          <div className="exp-title-row">
            <h3 className="exp-role-title">{exp.title}</h3>
            <div className="exp-badges-row">
              {exp.isCurrent && (
                <span className="badge badge-emerald">
                  <span className="status-dot"></span> Current Role
                </span>
              )}
              {exp.type && (
                <span className="badge badge-indigo">{exp.type}</span>
              )}
            </div>
          </div>
          <div className="exp-company-row">
            <span className="exp-company-name">{exp.company}</span>
            <span className="exp-meta-item">
              <FaMapMarkerAlt className="meta-icon" /> {exp.location}
            </span>
            <span className="exp-meta-item">
              <FaCalendarAlt className="meta-icon" /> {exp.period}
            </span>
          </div>
        </div>
      </div>

      {/* Summary */}
      <p className="exp-summary-text">{exp.summary}</p>

      {/* Key Achievements Bullet Points */}
      <div className="exp-achievements-box">
        <h4 className="achievements-title">Key Responsibilities & Impact:</h4>
        <ul className="achievements-list">
          {exp.achievements.map((item, aIdx) => (
            <li key={aIdx} className="achievement-item">
              <FaCheckCircle className="bullet-check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Skills / Tech Used */}
      <div className="exp-tech-tags">
        {exp.skills.map((skill, sIdx) => (
          <span key={sIdx} className="badge badge-cyan">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ExperienceCard
