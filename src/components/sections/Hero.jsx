import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { site } from '../../data/site'
import { totalServices } from '../../data/services'

function DashboardPreview() {
  const bars = [38, 48, 36, 58, 74, 92]
  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']

  return (
    <div className="dashboard-preview" aria-hidden="true">
      <div className="dashboard-preview__glow" />
      <div className="dashboard-card">
        <div className="dashboard-card__head">
          <span className="dashboard-card__title"><Icon name="chart" size={17} /> Delivery Overview</span>
          <span className="live-badge"><i /> Live</span>
        </div>
        <div className="dashboard-card__stats">
          <div><span>Projects delivered</span><strong>300+</strong><em>↗ 12.5% this quarter</em></div>
          <div><span>Active sprints</span><strong>18</strong><em className="muted">Across 6 timezones</em></div>
          <div><span>Client rating</span><strong>4.9/5</strong><em>↗ 4.8% this year</em></div>
        </div>
        <div className="dashboard-card__chart">
          <div className="dashboard-card__chart-head"><strong>Delivery velocity</strong><span>Last 6 months</span></div>
          <div className="chart">
            {bars.map((height, index) => (
              <div className="chart__bar-wrap" key={months[index]}>
                <div
                  className={`chart__bar ${index === bars.length - 1 ? 'chart__bar--peak' : ''}`}
                  style={{
                    height: `${height}%`,
                    animationDelay: `${0.45 + index * 0.09}s`,
                    WebkitAnimationDelay: `${0.45 + index * 0.09}s`,
                  }}
                />
                <span>{months[index]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow"><Icon name="sparkles" size={14} /> End-to-End Technology Partner</span>
          <h1>
            We Build Technology<br />
            That <span className="gradient-text">Moves Business</span><br />
            Forward.
          </h1>
          <p className="hero__lead">
            Mobile apps, web platforms, AI, cloud, Shopify, ERP/CRM and more — {totalServices} specialized services
            for startups, SMBs and enterprises. One trusted partner, {site.location.split(' · ')[1]}.
          </p>
          <div className="hero__actions">
            <Button to="/services" icon="arrow-right">Explore Services</Button>
            <Button to="/case-studies" variant="ghost" icon="arrow-up-right">View Case Studies</Button>
          </div>
          <div className="hero__meta">
            <span className="hero__avatars" aria-hidden="true">
              <i>AK</i><i>JM</i><i>SR</i><i>DL</i>
            </span>
            <span><strong>4.9/5</strong> client rating from 300+ projects worldwide</span>
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  )
}
