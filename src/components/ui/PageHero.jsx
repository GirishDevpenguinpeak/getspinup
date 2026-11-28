import Icon from './Icon'
import useRingNodeScan from '../../hooks/useRingNodeScan'
import { defaultHeroVisual } from '../../data/heroVisuals'

function HeroOrbit({ visual }) {
  const { orbitRef, nodeRefs } = useRingNodeScan(26)

  return (
    <div className="page-hero__visual" aria-hidden="true">
      <span className="page-hero__spark page-hero__spark--one" />
      <span className="page-hero__spark page-hero__spark--two" />

      <div className="orbit-field" ref={orbitRef}>
        <span className="orbit-field__ring orbit-field__ring--outer" />
        <span className="orbit-field__ring orbit-field__ring--inner" />
        <span className="orbit-field__core"><Icon name={visual.icon} size={32} /></span>
        {visual.nodes.map((node, index) => (
          <span
            className={`orbit-node orbit-node--${index + 1}`}
            key={node.label}
            ref={(el) => { nodeRefs.current[index] = el }}
          >
            <Icon name={node.icon} size={16} />
            <small>{node.label}</small>
          </span>
        ))}
      </div>

      <div className="page-hero__stat">
        <span>{visual.label}</span>
        <strong className="gradient-text">{visual.stat}</strong>
        <small>{visual.statLabel}</small>
      </div>
    </div>
  )
}

/** Shared hero for every dedicated page — copy on the left, page-specific motion on the right. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  visual = defaultHeroVisual,
  children,
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div className="page-hero__content">
          <div className="page-hero__top">
            <span className="section-tag"><span className="section-tag__dot" /> {eyebrow}</span>
          </div>

          <h1>{title}{highlight && <> <span className="gradient-text">{highlight}</span></>}</h1>
          {subtitle && <p>{subtitle}</p>}
          {children}
        </div>
        <HeroOrbit visual={visual} />
      </div>
    </section>
  )
}
