import { motion } from 'framer-motion'
import { profile } from '../data'
import { MagneticLink } from './MagneticLink'

const links = [
  { href: `mailto:${profile.email}`, label: profile.email },
  { href: `tel:${profile.phone.replace(/\s/g, '')}`, label: profile.phone },
  { href: profile.linkedin, label: 'LinkedIn', external: true },
  { href: profile.github, label: 'GitHub', external: true },
]

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="section-head reveal">
        <p className="section-label">Connect</p>
        <h2 className="section-title">Let’s build something reliable</h2>
        <p className="section-desc">
          Open to entry-level Software / AI Engineer roles. Reach out anytime.
        </p>
      </div>
      <div className="contact-links reveal">
        {links.map((link, i) =>
          link.external ? (
            <motion.a
              key={link.label}
              className="contact-pill magnetic"
              href={link.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {link.label}
            </motion.a>
          ) : (
            <MagneticLink key={link.label} className="contact-pill" href={link.href} strength={0.28}>
              {link.label}
            </MagneticLink>
          ),
        )}
      </div>
    </section>
  )
}
