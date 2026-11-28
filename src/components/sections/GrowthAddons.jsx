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
              <div className="growth-addon__head">
                <span className="growth-addon__icon"><Icon name={addon.icon} size={20} /></span>
                <span className="growth-addon__index">0{index + 1}</span>
              </div>
              <div className="growth-addon__copy">
                <h3>{addon.title}</h3>
                <p>{addon.text}</p>
              </div>
              <div className="growth-addon__foot">
                <strong className="growth-addon__price">{addon.price}</strong>
                <button type="button" className="growth-addon__plus" aria-label={`Explore ${addon.title}`}>
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
