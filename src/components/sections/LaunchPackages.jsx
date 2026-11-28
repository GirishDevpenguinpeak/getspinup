import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import { launchPackages } from '../../data/growth'

export default function LaunchPackages() {
  return (
    <section className="section growth-packages" id="launch-packages">
      <div className="container">
        <SectionHeading
          title="Launch Packages"
          subtitle="Choose your starting point. We launch, test, and optimize from there."
        />
        <div className="growth-packages__grid">
          {launchPackages.map((plan, index) => (
            <article className={`growth-plan reveal d${index + 1} ${plan.featured ? 'is-featured' : ''}`} key={plan.id}>
              {plan.featured && <span className="growth-plan__ribbon">★ MOST POPULAR</span>}
              <span className={`growth-plan__badge growth-plan__badge--${plan.featured ? 'gold' : plan.badge.toLowerCase()}`}>
                {plan.badge}
              </span>
              <h3>{plan.name}</h3>
              <p className="growth-plan__sub">{plan.sub}</p>
              <p className="growth-plan__price">{plan.price}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}><Icon name="check" size={14} strokeWidth={2.4} /> {feature}</li>
                ))}
              </ul>
              <p className="growth-plan__note">{plan.note}</p>
              <Button to="/contact" variant={plan.featured ? 'primary' : 'ghost'} className="btn--block">
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
