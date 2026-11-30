import { projects } from '../data'

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-head reveal">
        <p className="section-label">Selected work</p>
        <h2 className="section-title">Projects that ship intelligence</h2>
        <p className="section-desc">
          End-to-end RAG systems and streaming chatbots — from retrieval to deployment.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <article
            className="project-card reveal"
            key={project.title}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <p className="project-index">0{i + 1} / Project</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <ul className="project-highlights">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
