import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { growthAddons } from '../../data/growth'

export default function GrowthAddons() {
  return (
    <section className="section growth-addons" id="growth-addons">
      <div className="container">
        <SectionHeading
          title="Accelerate Your Growth"
          subtitle="Bolt on additional capabilities to test faster and scale smarter."
        />
        <div className="growth-addons__grid">
          {growthAddons.map((addon, index) => (
            <article
              className={`growth-addon reveal d${(index % 4) + 1} ${addon.wide ? 'growth-addon--wide' : ''}`}
              key={addon.title}
            >
              <span className="growth-addon__icon"><Icon name={addon.icon} size={18} /></span>
              <div className="growth-addon__copy">
                <h3>{addon.title}</h3>
                <p>{addon.text}</p>
                <strong>{addon.price}</strong>
              </div>
              <button type="button" className="growth-addon__plus" aria-label={`Explore ${addon.title}`}>
                <Icon name="plus" size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
