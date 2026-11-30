const items = [
  'Python',
  'RAG',
  'FastAPI',
  'React',
  'LLMs',
  'FAISS',
  'MongoDB',
  'Docker',
  'AWS',
  'NLP',
  'TensorFlow',
  'PostgreSQL',
]

export function Marquee() {
  const loop = [...items, ...items]

  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee-item">
            {item}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
