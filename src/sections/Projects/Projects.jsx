import { useState } from 'react'
import { FaLaptopCode } from 'react-icons/fa'
import { projects } from './projects.data'
import ProjectCard from './ProjectCard'
import './Projects.css'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true
    return p.category === activeCategory
  })

  return (
    <section id="projects" className="portfolio-projects">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill">
            <FaLaptopCode />
            <span>Portfolio Highlights</span>
          </div>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects & Deployments</span>
          </h2>
          <p className="section-subtitle">
            A proven track record spanning startup engineering, interactive Single Page Applications,
            enterprise government platforms, and AI computer vision pipelines.
          </p>
        </div>

        {/* Category Filters */}
        <div className="projects-filter-bar">
          <button
            className={`proj-filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Projects ({projects.length})
          </button>
          <button
            className={`proj-filter-btn ${activeCategory === 'web' ? 'active' : ''}`}
            onClick={() => setActiveCategory('web')}
          >
            Web & React SPAs
          </button>
          <button
            className={`proj-filter-btn ${activeCategory === 'enterprise' ? 'active' : ''}`}
            onClick={() => setActiveCategory('enterprise')}
          >
            Enterprise & Port Systems
          </button>
          <button
            className={`proj-filter-btn ${activeCategory === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveCategory('ai')}
          >
            AI & Computer Vision
          </button>
          <button
            className={`proj-filter-btn ${activeCategory === 'involvement' ? 'active' : ''}`}
            onClick={() => setActiveCategory('involvement')}
          >
            Digital Asset Initiatives
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
