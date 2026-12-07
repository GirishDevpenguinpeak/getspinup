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

/** Turns 0–100 values into a line across a 200 × 40 box. */
function trendPath(points) {
  const step = 200 / (points.length - 1)
  return points
    .map((value, index) => `${index ? 'L' : 'M'}${(index * step).toFixed(1)},${(38 - value * 0.36).toFixed(1)}`)
    .join(' ')
}

function ModuleTrend({ module, delay }) {
  const line = trendPath(module.points)
  const gradientId = `growth-trend-${module.tone}`

  return (
    <div className={`growth-dashboard__module growth-dashboard__module--${module.tone}`}>
      <span className="growth-dashboard__module-name">
        <i><Icon name={module.icon} size={15} /></i>
        {module.label}
      </span>
      <svg
        className="growth-dashboard__trend"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        role="img"
        aria-label={`${module.label} trending upwards`}
        style={{ animationDelay: `${delay}s` }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line} L200,40 L0,40 Z`} fill={`url(#${gradientId})`} />
        <path d={line} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

function GrowthDashboard() {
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

        <div className="growth-dashboard__modules">
          {growthDashboard.modules.map((module, index) => (
            <ModuleTrend module={module} delay={0.2 + index * 0.25} key={module.label} />
          ))}
        </div>

        <div className="growth-dashboard__months" aria-hidden="true">
          <span>
            {growthDashboard.months.map((month) => <b key={month}>{month}</b>)}
          </span>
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
              We connect your business systems and marketing into a streamlined growth engine — deploying, testing, optimizing and scaling the strategies that deliver measurable results.
            </p>
          </div>
          <GrowthDashboard />
        </div>
      </div>
      <GrowthSteps />
    </section>
  )
}
