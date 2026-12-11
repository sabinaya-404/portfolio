function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-top">
        <p className="project-number">NO. {project.id}</p>
        <p className="project-status">{project.status}</p>
      </div>
      <p className="project-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-features">
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="project-bottom">
        {project.url ? (
          <a
            href={project.url}
            className="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW ON GITHUB
          </a>
        ) : (
          <span className="project-private">{project.privateNote}</span>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
