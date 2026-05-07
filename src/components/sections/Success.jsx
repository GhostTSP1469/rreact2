const stats = [
  ['15K+', 'Students'],
  ['75%', 'Total success'],
  ['35', 'Main questions'],
  ['26', 'Chief experts'],
  ['16', 'Years of experience'],
]

export default function Success() {
  return (
    <section className="section success">
      <div className="section-title">
        <h2>Our Success</h2>
        <p>Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae sollicitudin at nec nam et pharetra gravida.</p>
      </div>
      <div className="stats-grid">
        {stats.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
