import { certifications, education } from '../data'

export function Education() {
  return (
    <section className="section" id="education">
      <div className="section-head reveal">
        <p className="section-label">Learning</p>
        <h2 className="section-title">Education & certifications</h2>
        <p className="section-desc">
          Formal AI/ML training paired with focused industry credentials.
        </p>
      </div>
      <div className="edu-block">
        <div className="edu-main reveal">
          <h3>{education.degree}</h3>
          <p className="edu-meta">{education.school}</p>
          <div className="edu-stats">
            <div className="edu-stat">
              <strong>{education.period}</strong>
              <span>Duration</span>
            </div>
            <div className="edu-stat">
              <strong>{education.cgpa}</strong>
              <span>CGPA</span>
            </div>
          </div>
        </div>
        <aside className="certs reveal" style={{ transitionDelay: '100ms' }}>
          <h3>Certifications</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
