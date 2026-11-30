import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { useReveal } from './hooks/useReveal'
import { profile } from './data'

export default function App() {
  useReveal()

  return (
    <>
      <div className="ambient" aria-hidden />
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <Marquee />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>
          © {new Date().getFullYear()} {profile.shortName}
        </span>
        <span>Beige · Antique white · Built with care</span>
      </footer>
    </>
  )
}
