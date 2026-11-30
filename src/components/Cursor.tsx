import { useCursor } from '../hooks/useCursor'

export function Cursor() {
  const { cursorRef, ringRef, trailRefs } = useCursor()

  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="cursor-trail"
          ref={(el) => {
            trailRefs.current[i] = el
          }}
          aria-hidden
        />
      ))}
      <div ref={cursorRef} className="cursor" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  )
}
