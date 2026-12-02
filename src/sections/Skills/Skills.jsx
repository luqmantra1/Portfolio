import { FaCogs } from 'react-icons/fa'
import { skillCategories } from './skills.data'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="portfolio-skills">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill">
            <FaCogs />
            <span>Technical Arsenal</span>
          </div>
          <h2 className="section-title">
            Core <span className="text-gradient">Skills & Capabilities</span>
          </h2>
          <p className="section-subtitle">
            An enterprise-proven blend of systems administration, cybersecurity engineering,
            and modern full-stack development.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {skillCategories.map((cat) => {
            const CategoryIcon = cat.icon
            return (
              <div key={cat.id} className={`skill-category-card glass-panel category-${cat.colorClass}`}>
                <div className="category-header">
                  <div className="category-icon-box">
                    <CategoryIcon className="category-icon" />
                  </div>
                  <div className="category-info">
                    <h3 className="category-title">{cat.title}</h3>
                    <p className="category-desc">{cat.description}</p>
                  </div>
                </div>

                <div className="skills-items-list">
                  {cat.skills.map((skill, idx) => (
                    <div key={idx} className="skill-item-row">
                      <span className="skill-item-name">{skill.name}</span>
                      <span className={`skill-level-badge level-${skill.level.toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
