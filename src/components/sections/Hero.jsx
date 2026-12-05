import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import useRingNodeScan from '../../hooks/useRingNodeScan'
import { customerTypes } from '../../data/audience'

/** The orbit alternates on its own: the first switch comes quickly, later ones leave time to read. */
const FIRST_SWITCH_MS = 3000
const ROTATE_MS = 5000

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

/* Clockwise from the top. Short labels sit beside the core and in the bottom pair, where space is tightest. */
const industryOrder = [
  'Trade Services', 'Digital Services', 'E-commerce', 'Restaurants & Bars', 'Startups',
  "SMB's", 'Entertainment & Events', 'Hospitality', 'Accommodation',
]
const industries = industryOrder
  .map((label) => customerTypes.find((type) => type.label === label))
  .filter(Boolean)

/* `nine` picks the nine-slot orbit layout; `refOffset` keeps every node's ref index unique across both sets. */
const views = [
  { id: 'industries', label: 'Industries', icon: 'users', coreLabel: 'INDUSTRIES', items: industries, nine: true, refOffset: techStack.length },
  { id: 'tech', label: 'Tech Stack', icon: 'cpu', coreLabel: 'TECH STACK', items: techStack, nine: false, refOffset: 0 },
]

/** Long "A & B" industry labels break in two so the pill stays narrow enough to clear the core. */
function twoLine(label) {
  const [first, rest] = label.split(/ (?=& )/)
  return rest ? <>{first}<br />{rest}</> : label
}

function TechStackVisual({ view, onSelect, pauseProps }) {
  const { orbitRef, nodeRefs } = useRingNodeScan(28)
  const activeIndex = views.findIndex((item) => item.id === view)

  return (
    <div className="hero-tech">
      <span className="hero-tech__glow" aria-hidden="true" />
      <span className="hero-tech__grid" aria-hidden="true" />

      <div className="audience__switch hero__switch" role="group" aria-label="Choose what the hero shows" {...pauseProps}>
        <span className="audience__thumb" style={{ '--tab-index': activeIndex }} aria-hidden="true" />
        {views.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={view === item.id}
            className={`audience__tab ${view === item.id ? 'is-active' : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <Icon name={item.icon} size={16} />
            {item.label}
          </button>
        ))}
      </div>

      <div className="hero-tech__orbit" ref={orbitRef} aria-hidden="true">
        <span className="hero-tech__ring hero-tech__ring--outer" />
        <span className="hero-tech__ring hero-tech__ring--inner" />
        <span className="hero-tech__pulse-ring" />
        <span className="hero-tech__spark hero-tech__spark--one" />
        <span className="hero-tech__spark hero-tech__spark--two" />

        <div className="hero-tech__core">
          <span className="hero-tech__core-icon"><Icon name="cpu" size={30} /></span>
          <strong>SPINUP</strong>
          <small>{views[activeIndex].coreLabel}</small>
        </div>

        {/* Both sets stay mounted so they can cross-fade and keep their ring-scan timing. */}
        {views.map((set) => set.items.map((item, index) => (
          <div
            className={[
              'hero-tech__node',
              set.nine ? `hero-tech__node--industry hero-tech__node--nine-${index + 1}` : `hero-tech__node--${index + 1}`,
              set.id === view ? 'is-active' : '',
            ].join(' ')}
            key={`${set.id}-${item.label}`}
            ref={(el) => { nodeRefs.current[set.refOffset + index] = el }}
            style={{ '--i': index, '--float-delay': `${index * 0.3}s` }}
          >
            <span className="hero-tech__node-icon"><Icon name={item.icon} size={16} /></span>
            <span className="hero-tech__node-copy">
              <strong>{set.nine ? twoLine(item.label) : item.label}</strong>
              {item.detail && <small>{item.detail}</small>}
            </span>
          </div>
        )))}
      </div>
    </div>
  )
}

export default function Hero() {
  const [view, setView] = useState('industries')
  const [paused, setPaused] = useState(false)
  const hasSwitched = useRef(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setTimeout(() => {
      hasSwitched.current = true
      setView((current) => (current === 'tech' ? 'industries' : 'tech'))
    }, hasSwitched.current ? ROTATE_MS : FIRST_SWITCH_MS)
    return () => clearTimeout(timer)
  }, [view, paused])

  const selectView = (id) => {
    hasSwitched.current = true
    setView(id)
  }

  /* Hold the rotation while a mouse rests on the switch. Touch is ignored: it never "leaves". */
  const pauseProps = {
    onPointerEnter: (event) => { if (event.pointerType === 'mouse') setPaused(true) },
    onPointerLeave: () => setPaused(false),
  }

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow"><Icon name="cpu" size={14} /> Your Entire Tech &amp; Marketing Partner</span>
          <h1>
            <span className="gradient-text">
              We Discover, Build, Optimize,<br className="hero__break" />{' '}
              &amp; Scale Your Business<br className="hero__break" />{' '}
              For Success
            </span>
          </h1>
          <p className="hero__subhead gradient-text">
            Modular Technology Strategies, Hyper-Focused Marketing &amp; Entrepreneurial Expertise to Accelerate Business Growth.
          </p>
          <p className="hero__lead">
            Certified Experts in Mobile apps, web platforms, AI, SEO, Shopify, ERP/CRM, Zoho, Digital
            Ads, SMM, IoT and blockchain — 67 specialized services from one accountable team, Serving
            15+ countries.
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
        <TechStackVisual view={view} onSelect={selectView} pauseProps={pauseProps} />
      </div>
    </section>
  )
}
