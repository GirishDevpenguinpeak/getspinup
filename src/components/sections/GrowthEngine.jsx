import BuildTerminal from '../ui/BuildTerminal'
import Icon from '../ui/Icon'
import { growthDashboard } from '../../data/growth'

const growthSteps = [
  { icon: 'search', label: 'Learn' },
  { icon: 'layers', label: 'Architect' },
  { icon: 'rocket', label: 'Launch' },
  { icon: 'target', label: 'Test' },
  { icon: 'trending-up', label: 'Optimize' },
  { icon: 'chart-column', label: 'Scale' },
]

function GrowthDashboard() {
  const xPositions = [77.7, 150.3, 223, 295.7, 368.3, 439.6]

  return (
    <div className="growth-dashboard reveal d2">
      <span className="growth-dashboard__glow" />
      <span className="growth-dashboard__ring growth-dashboard__ring--one" />
      <span className="growth-dashboard__ring growth-dashboard__ring--two" />

      <div className="growth-dashboard__card">
        <div className="growth-dashboard__head">
          <div className="growth-dashboard__brand">
            <span className="growth-dashboard__spark"><Icon name="zap" size={16} strokeWidth={2.4} /></span>
            <span className="growth-dashboard__wordmark">SPINUP</span>
            <strong>{growthDashboard.title}</strong>
          </div>
          <span className="growth-dashboard__status">{growthDashboard.status}</span>
        </div>

        <div className="growth-dashboard__metrics">
          {growthDashboard.metrics.map((metric) => (
            <div className={`growth-dashboard__metric growth-dashboard__metric--${metric.tone}`} key={metric.label}>
              <span className="growth-dashboard__metric-icon"><Icon name={metric.icon} size={23} /></span>
              <strong>{metric.value}</strong>
              <small>{metric.label}</small>
            </div>
          ))}
        </div>

        <div className="growth-dashboard__chart">
          <svg viewBox="0 0 446 112" preserveAspectRatio="none" role="img" aria-label="Growth trend from February to July">
            <defs>
              <linearGradient id="growth-area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="growth-dashboard__area"
              d={`${growthDashboard.chartPath} L441,77 L5,77 Z`}
              fill="url(#growth-area-gradient)"
            />
            <path className="growth-dashboard__line" d={growthDashboard.chartPath} fill="none" />
            {growthDashboard.months.map((month, index) => (
              <text className="growth-dashboard__month" x={xPositions[index]} y="103" textAnchor="middle" key={month}>
                {month}
              </text>
            ))}
          </svg>
        </div>

        <div className="growth-dashboard__bars">
          {growthDashboard.bars.map((width, index) => (
            <span className="growth-dashboard__bar" key={width}>
              <i style={{ width: `${width}%`, animationDelay: `${index * 0.2}s` }} />
            </span>
          ))}
        </div>
      </div>

      <BuildTerminal />
    </div>
  )
}

function GrowthSteps() {
  return (
    <div className="growth-steps">
      <div className="container">
        <div className="hero-steps reveal" aria-label="Our growth engine steps">
          {growthSteps.map((step, index) => (
            <div className="hero-steps__item" key={step.label}>
              <span className="hero-steps__icon">
                <Icon name={step.icon} size={16} />
                <i className="hero-steps__num" aria-hidden="true">{index + 1}</i>
              </span>
              <span className="hero-steps__label">{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function GrowthEngine() {
  return (
    <section className="section growth-engine" id="growth-engine">
      <div className="container">
        <div className="growth-engine__grid">
          <div className="growth-engine__copy reveal d1">
            <h2>We Build <span className="gradient-text">Integrated Growth Engines</span> for Extreme Sales Efficiency</h2>
            <p>
              We don't just set things up — we launch your marketing, test what works, refine it with real data, and scale what drives revenue. Everything integrated.
            </p>
          </div>
          <GrowthDashboard />
        </div>
      </div>
      <GrowthSteps />
    </section>
  )
}
