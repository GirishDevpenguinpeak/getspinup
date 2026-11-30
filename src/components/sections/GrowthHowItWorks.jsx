import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { growthHowItWorks } from '../../data/growth'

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
              <p>{step.text}</p>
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
