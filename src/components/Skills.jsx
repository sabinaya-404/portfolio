import './Skills.css'
import skillsPanels from './skillsData'

function Skills() {
  return (
    <section id="skills" className="content-section">
      <p className="section-label">03 / SKILLS</p>
      <h2>STACK &amp; TOOLS</h2>
      <p className="skills-intro">
        Highlighted chips are what I use every day. Plain chips are what I am
        still learning.
      </p>

      <div className="skills-grid">
        {skillsPanels.map((panel) => (
          <article key={panel.id} className="skills-panel">
            <h3>{panel.title}</h3>
            <div className="skills-chips">
              {panel.chips.map((chip) => (
                <span
                  key={chip.label}
                  className={chip.active ? 'chip chip-active' : 'chip'}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
