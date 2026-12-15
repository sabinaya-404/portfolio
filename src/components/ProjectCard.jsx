import { motion } from 'motion/react'
import { inViewOnce } from './motionPresets'

function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.06, 0.24),
      }}
    >
      <div className="project-top">
        <p className="project-number">NO. {project.id}</p>
        <p className="project-status">{project.status}</p>
      </div>
      <p className="project-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.details && (
        <ul className="project-points">
          {project.details.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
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
    </motion.article>
  )
}

export default ProjectCard
