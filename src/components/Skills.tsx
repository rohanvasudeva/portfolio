import { motion } from 'framer-motion'
import { skills } from '../data'

export function Skills() {
  const entries = Object.entries(skills)

  return (
    <section className="section" id="skills">
      <div className="section-head reveal">
        <p className="section-label">Capabilities</p>
        <h2 className="section-title">Technical skills</h2>
        <p className="section-desc">
          A toolkit spanning programming, web, backend, databases, and modern AI/RAG stacks.
          Tap a chip — they bounce.
        </p>
      </div>
      <div className="skills-wrap">
        {entries.map(([group, items], i) => (
          <motion.div
            className="skill-group reveal"
            key={group}
            style={{ transitionDelay: `${i * 60}ms` }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          >
            <h3>{group}</h3>
            <div className="skill-chips">
              {items.map((item) => (
                <motion.button
                  type="button"
                  className="skill-chip interactive"
                  key={item}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.92, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 16 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
