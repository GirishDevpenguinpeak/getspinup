import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { growthHowItWorks } from '../../data/growth'

function StepDescription({ step }) {
  const [expanded, setExpanded] = useState(false)
  const descriptionId = `growth-step-${step.number}-description`

  function toggleDescription(event) {
    event.preventDefault()
    setExpanded(!expanded)
  }

  return (
    <>
      <p
        id={descriptionId}
        className={`growth-how__description${expanded ? ' is-expanded' : ''}`}
      >
        {step.text}
      </p>
      <a
        className="growth-how__read-more"
        href={`#${descriptionId}`}
        aria-controls={descriptionId}
        aria-expanded={expanded}
        aria-label={`${expanded ? 'Read less' : 'Read more'} about ${step.title}`}
        onClick={toggleDescription}
      >
        {expanded ? 'Read less' : 'Read more'}
      </a>
    </>
  )
}

export default function GrowthHowItWorks() {
  return (
    <section className="section growth-how" id="how-it-works">
      <div className="container">
        <SectionHeading
          title="How It Works"
          subtitle="Launch fast. Learn fast. Grow fast."
        />
        <div className="growth-how__track">
          <span className="growth-how__line" />
          {growthHowItWorks.map((step, index) => (
            <article className={`growth-how__card reveal d${index + 1}`} key={step.number}>
              <span className="growth-how__badge"><Icon name={step.icon} size={30} /></span>
              <span className="growth-how__step">STEP {step.number}</span>
              <h3>{step.title}</h3>
              <StepDescription step={step} />
              <span className="growth-how__certified">
                <Icon name="circle-check-big" size={14} /> Certified Partner
              </span>
              <div className="growth-how__logos">
                {step.logos.map((logo) => <span key={logo}>{logo}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
