import type { ReactNode } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

type Props = {
  href: string
  className?: string
  children: ReactNode
  strength?: number
}

export function MagneticLink({ href, className, children, strength = 0.32 }: Props) {
  const { ref, onMove, onLeave } = useMagnetic(strength)

  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      className={`magnetic ${className ?? ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span className="magnetic-inner">{children}</span>
    </a>
  )
}
