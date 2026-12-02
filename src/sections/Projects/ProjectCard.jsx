import { FaExternalLinkAlt, FaGithub, FaLaptopCode, FaCheckCircle, FaStar } from 'react-icons/fa'

function ProjectCard({ project }) {
  return (
    <div className={`project-card glass-panel ${project.featured ? 'project-card-featured' : ''}`}>
      {/* Media Preview Frame */}
      <div className="project-image-box">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-cover-image"
            onError={(e) => {
              e.target.style.display = 'none'
              if (e.target.nextElementSibling) {
                e.target.nextElementSibling.style.display = 'flex'
              }
            }}
          />
        ) : null}
        <div className="project-image-fallback" style={{ display: project.image ? 'none' : 'flex' }}>
          <FaLaptopCode className="fallback-icon" />
          <span>{project.title}</span>
        </div>

        <div className="project-overlay-badge">
          {project.featured && (
            <span className="badge badge-featured">
              <FaStar className="star-icon" /> Featured
            </span>
          )}
          <span className="badge badge-tag">{project.tag}</span>
        </div>
      </div>

      {/* Project Content */}
      <div className="project-content-body">
        <div className="project-client-name">{project.client}</div>
        <h3 className="project-heading">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {/* Tech Pills */}
        <div className="project-tech-pills">
          {project.tech.map((tech, tIdx) => (
            <span key={tIdx} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        {/* Links Row */}
        <div className="project-links-row">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-link live-link"
            >
              <FaExternalLinkAlt /> Live Deployment
            </a>
          ) : (
            <span className="project-action-static">
              <FaCheckCircle className="check-icon" /> Verified Project
            </span>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-link code-link"
            >
              <FaGithub /> View Code
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
