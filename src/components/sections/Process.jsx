import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { processSteps } from '../../data/process'

export default function Process({ showHeading = true }) {
  return (
    <section className="section process" id="process">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="How we work"
            title="A Clear Process."
            highlight="No Surprises."
            subtitle="Six defined phases, working demos every two weeks, and direct access to the team building your product."
          />
        )}
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className={`process-card reveal d${index % 3}`} key={step.id}>
              <span className="process-card__number">{step.number}</span>
              <span className="process-card__icon"><Icon name={step.icon} size={22} /></span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.deliverables.map((item) => <li key={item}><Icon name="check" size={13} />{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
