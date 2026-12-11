function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-main">
        <p className="project-meta">
          NO. {project.id} · {project.category}
        </p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="project-bottom">
        <p className="project-status">{project.status}</p>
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
