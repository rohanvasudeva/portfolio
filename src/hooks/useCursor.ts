import { useEffect, useRef } from 'react'

export function useCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let mx = 0
    let my = 0
    let rx = 0
    let ry = 0
    const trail = Array.from({ length: 5 }, () => ({ x: 0, y: 0 }))
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      cursor.style.left = `${mx}px`
      cursor.style.top = `${my}px`
    }

    const animate = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.left = `${rx}px`
      ring.style.top = `${ry}px`

      let px = mx
      let py = my
      trail.forEach((point, i) => {
        point.x += (px - point.x) * (0.22 - i * 0.02)
        point.y += (py - point.y) * (0.22 - i * 0.02)
        const el = trailRefs.current[i]
        if (el) {
          el.style.left = `${point.x}px`
          el.style.top = `${point.y}px`
          el.style.opacity = String(0.35 - i * 0.05)
        }
        px = point.x
        py = point.y
      })

      raf = requestAnimationFrame(animate)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const interactive = target?.closest(
        'a, button, .skill-group, .contact-pill, .skill-chip, .hero-letter',
      )
      cursor.classList.toggle('hover', Boolean(interactive))
      ring.classList.toggle('hover', Boolean(interactive))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return { cursorRef, ringRef, trailRefs }
}
