import Button from '../ui/Button'
import Icon from '../ui/Icon'
import useRingNodeScan from '../../hooks/useRingNodeScan'
import { site } from '../../data/site'
import { totalCategories, totalServices } from '../../data/services'

const techStack = [
  { icon: 'smartphone', label: 'Mobile Apps', detail: 'iOS · Android' },
  { icon: 'globe', label: 'Web Platforms', detail: 'Apps · Portals' },
  { icon: 'brain', label: 'AI & Automation', detail: 'LLMs · Agents' },
  { icon: 'cloud', label: 'Cloud & DevOps', detail: 'AWS · Azure' },
  { icon: 'shopping-bag', label: 'Shopify', detail: 'Storefronts' },
  { icon: 'database', label: 'ERP / CRM', detail: 'Custom systems' },
  { icon: 'link', label: 'IoT & APIs', detail: 'Connected devices' },
  { icon: 'shield', label: 'Blockchain', detail: 'Secure ledgers' },
]

const serviceTags = [
  { icon: 'smartphone', label: 'Apps' },
  { icon: 'globe', label: 'Web' },
  { icon: 'brain', label: 'AI' },
  { icon: 'cloud', label: 'Cloud' },
  { icon: 'shopping-bag', label: 'Commerce' },
  { icon: 'database', label: 'ERP / CRM' },
  { icon: 'workflow', label: 'Zoho' },
  { icon: 'layers', label: 'Odoo' },
  { icon: 'zap', label: 'GHL' },
]

function TechStackVisual() {
  const { orbitRef, nodeRefs } = useRingNodeScan(28)

  return (
    <div className="hero-tech" aria-hidden="true">
      <span className="hero-tech__glow" />
      <span className="hero-tech__grid" />

      <div className="hero-tech__orbit" ref={orbitRef}>
        <span className="hero-tech__ring hero-tech__ring--outer" />
        <span className="hero-tech__ring hero-tech__ring--inner" />
        <span className="hero-tech__pulse-ring" />
        <span className="hero-tech__spark hero-tech__spark--one" />
        <span className="hero-tech__spark hero-tech__spark--two" />

        <div className="hero-tech__core">
          <span className="hero-tech__core-icon"><Icon name="cpu" size={30} /></span>
          <strong>SPINUP</strong>
          <small>TECH STACK</small>
        </div>

        {techStack.map((service, index) => (
          <div
            className={`hero-tech__node hero-tech__node--${index + 1}`}
            key={service.label}
            ref={(el) => { nodeRefs.current[index] = el }}
            style={{ '--float-delay': `${index * 0.3}s` }}
          >
            <span className="hero-tech__node-icon"><Icon name={service.icon} size={16} /></span>
            <span className="hero-tech__node-copy">
              <strong>{service.label}</strong>
              <small>{service.detail}</small>
            </span>
          </div>
        ))}
      </div>

      <div className="hero-tech__terminal">
        <div className="hero-tech__terminal-bar">
          <i /><i /><i />
          <span>spinup.os — live build</span>
          <em><b /> ONLINE</em>
        </div>
        <div className="hero-tech__terminal-body">
          <p><span>›</span> build <b>mobile-app</b><em>✓ shipped</em></p>
          <p><span>›</span> deploy <b>web-platform</b><em>✓ shipped</em></p>
          <p><span>›</span> train <b>ai-agent</b><em className="is-running">● running</em></p>
        </div>
        <div className="hero-tech__terminal-foot">
          <span>{totalServices} services</span>
          <span>{totalCategories} categories</span>
          <span>15+ countries</span>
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
          <span className="hero__eyebrow"><Icon name="cpu" size={14} /> Your Entire Tech &amp; Marketing Partner</span>
          <h1>
            Your Entire<br />
            <span className="gradient-text">Technology Stack.</span><br />
            One Trusted Partner.
          </h1>
          <p className="hero__lead">
            Mobile apps, web platforms, AI, cloud, Shopify, ERP/CRM, Zoho, Odoo, GHL, IoT and blockchain — {totalServices} specialized
            services from one accountable team, {site.location.split(' · ')[1]}.
          </p>
          <div className="hero__service-tags" aria-label="Services at a glance">
            {serviceTags.map((tag) => (
              <span key={tag.label}><Icon name={tag.icon} size={16} /> {tag.label}</span>
            ))}
          </div>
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
        <TechStackVisual />
      </div>
    </section>
  )
}
