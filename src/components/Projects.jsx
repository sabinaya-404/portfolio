import './Projects.css'
import projects from './projectsData'
import ProjectCard from './ProjectCard'

function Projects() {
  return (
    <section id="projects" className="content-section">
      <p className="section-label">02 / PROJECTS</p>
      <h2>THINGS I'M TRYING TO MAKE WORK</h2>
      <p className="projects-intro">
        Things I am building while learning. Some works, some mostly works.
      </p>
      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
