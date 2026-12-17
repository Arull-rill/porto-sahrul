const items = [
  'PHP', 'Laravel', 'React', 'Vue.js', 'JavaScript',
  'MySQL', 'Next.js', 'Git & GitHub', 'Postman', 'REST API',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={t + i}>{t}</span>
        ))}
      </div>
    </div>
  )
}
