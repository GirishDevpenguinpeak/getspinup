import { stats } from '../../data/stats'

export default function StatsBar() {
  return (
    <section className="stats-bar" aria-label="Company at a glance">
      <div className="container stats-bar__grid">
        {stats.map((stat, index) => (
          <div className={`stats-bar__item reveal d${index % 3}`} key={stat.label}>
            <strong className="gradient-text">{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
