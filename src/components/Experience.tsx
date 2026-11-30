import { experience } from '../data'

export function Experience() {
  return (
    <section className="section" id="work">
      <div className="section-head reveal">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Technical experience</h2>
        <p className="section-desc">
          Hands-on AI internship work spanning ML systems, product testing, and Flask APIs.
        </p>
      </div>
      <div className="experience-list">
        {experience.map((job, i) => (
          <article
            className="exp-item reveal"
            key={`${job.company}-${job.period}`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <p className="exp-period">{job.period}</p>
            <div>
              <h3 className="exp-role">{job.role}</h3>
              <p className="exp-company">{job.company}</p>
              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
