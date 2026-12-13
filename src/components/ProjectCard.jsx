function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-main">
        <div className="project-top">
          <p className="project-number">NO. {project.id}</p>
          <p className="project-status">{project.status}</p>
        </div>
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className={`project-bottom${project.website ? ' has-actions' : ''}`}>
          <a
            href={project.url}
            className="project-link project-link-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW ON GITHUB
          </a>
          {project.website && (
            <a
              href={project.website}
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              VISIT WEBSITE
            </a>
          )}
        </div>
      </div>
      {project.details && (
        <aside className="project-details">
          <h4>WHAT IT DOES</h4>
          <ul>
            {project.details.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  )
}

export default ProjectCard
