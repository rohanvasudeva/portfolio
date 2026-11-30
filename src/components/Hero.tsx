import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { profile } from '../data'
import { MagneticLink } from './MagneticLink'

const nameLines = [
  { text: 'Chava Rohan', accent: false },
  { text: 'Vasudeva', accent: true },
]

export function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const arcX = useTransform(sx, [-0.5, 0.5], [-28, 28])
  const arcY = useTransform(sy, [-0.5, 0.5], [-18, 18])
  const orbAX = useTransform(sx, [-0.5, 0.5], [20, -20])
  const orbAY = useTransform(sy, [-0.5, 0.5], [12, -12])
  const orbBX = useTransform(orbAX, (v) => -v)
  const orbBY = useTransform(orbAY, (v) => -v)
  const glowX = useTransform(sx, (v) => `${50 + v * 40}%`)
  const glowY = useTransform(sy, (v) => `${40 + v * 30}%`)
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX} ${glowY}, rgba(255,253,249,0.75), transparent 55%)`

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my])

  return (
    <section className="hero" id="top">
      <div className="hero-stage" aria-hidden>
        <motion.div className="hero-wash" style={{ background: glow }} />
        <motion.div className="hero-arc" style={{ x: arcX, y: arcY }} />
        <div className="hero-line hero-line-a" />
        <div className="hero-line hero-line-b" />
        <motion.div className="floating-orb orb-a" style={{ x: orbAX, y: orbAY }} />
        <motion.div className="floating-orb orb-b" style={{ x: orbBX, y: orbBY }} />
      </div>

      <div className="hero-copy">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.title} · {profile.location}
        </motion.p>
        <h1 className="hero-name">
          {nameLines.map((line, lineIndex) => (
            <span
              key={line.text}
              className={`hero-line-text${line.accent ? ' accent' : ''}`}
            >
              {line.text.split('').map((char, i) => (
                <motion.span
                  key={`${line.text}-${i}`}
                  className="hero-letter"
                  initial={{ opacity: 0, y: 36, rotateX: 40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + lineIndex * 0.18 + i * 0.028,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -8, color: 'var(--olive)', transition: { duration: 0.18 } }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.summary}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <MagneticLink className="btn-primary" href="#projects">
            View projects
          </MagneticLink>
          <MagneticLink className="btn-ghost" href={`mailto:${profile.email}`}>
            Contact me
          </MagneticLink>
        </motion.div>
      </div>

      <motion.p
        className="hero-aside"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.55 }}
      >
        <span className="hero-pulse" />
        Intelligent systems · Python · AI/ML · Full-stack
      </motion.p>
    </section>
  )
}
