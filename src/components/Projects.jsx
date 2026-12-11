import './Projects.css'
import projects from './projectsData'
import ProjectCard from './ProjectCard'

function Projects() {
  return (
    <section id="projects" className="content-section">
      <p className="section-label">02 / PROJECTS</p>
      <h2>THINGS I'M TRYING TO MAKE WORK</h2>
      <p className="projects-intro">
        Stuff I'm building and figuring out as I go. Some of it works, some of
        it mostly works, and I'm still learning a lot of it — that's the point.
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
