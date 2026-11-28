import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { growthRetainers } from '../../data/growth'

export default function GrowthRetainers() {
  return (
    <section className="section growth-retainers" id="growth-retainers">
      <div className="container">
        <SectionHeading
          title="Growth Management Agency"
          subtitle="Monthly plans to keep testing, refining, and scaling what works."
        />
        <div className="growth-retainer__grid">
          {growthRetainers.map((plan, index) => (
            <article className={`growth-retainer growth-retainer--${plan.tone} reveal d${index + 1}`} key={plan.name}>
              <button type="button" className="growth-retainer__plus" aria-label={`Explore ${plan.name}`}>
                <Icon name="plus" size={19} />
              </button>
              <span className="growth-retainer__label">{plan.label}</span>
              <h3>{plan.name}</h3>
              <p className="growth-retainer__price">{plan.price}</p>
              <p className="growth-retainer__text">{plan.text}</p>
              <p className="growth-retainer__note">{plan.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
