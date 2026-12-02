import { useState } from 'react'
import { FaBriefcase } from 'react-icons/fa'
import { experiences } from './experience.data'
import ExperienceCard from './ExperienceCard'
import './Experience.css'

function Experience() {
  const [filter, setFilter] = useState('all')

  const filtered = experiences.filter((item) => {
    if (filter === 'all') return true
    return item.category === filter
  })

  return (
    <section id="experience" className="portfolio-experience">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill">
            <FaBriefcase />
            <span>Career Track Record</span>
          </div>
          <h2 className="section-title">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on technical roles spanning enterprise systems administration, cyber defense,
            and full-stack software development.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="experience-filter-tabs">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Experiences ({experiences.length})
          </button>
          <button
            className={`filter-btn ${filter === 'enterprise' ? 'active' : ''}`}
            onClick={() => setFilter('enterprise')}
          >
            Enterprise & Systems
          </button>
          <button
            className={`filter-btn ${filter === 'software' ? 'active' : ''}`}
            onClick={() => setFilter('software')}
          >
            Software Engineering
          </button>
          <button
            className={`filter-btn ${filter === 'freelance' ? 'active' : ''}`}
            onClick={() => setFilter('freelance')}
          >
            Freelance & AI Solutions
          </button>
        </div>

        {/* Experience Timeline Cards */}
        <div className="experience-timeline-container">
          {filtered.map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
