import Icon from '../ui/Icon'
import Button from '../ui/Button'
import { whyUs } from '../../data/engagement'

export default function WhyUs({ showHeading = true }) {
  return (
    <section className="section why-us">
      <div className={`container why-us__grid ${showHeading ? '' : 'why-us__grid--wide'}`.trim()}>
        {showHeading && (
          <div className="why-us__copy reveal">
            <span className="section-tag"><span className="section-tag__dot" /> Why choose us</span>
            <h2>One Partner For<br /><span className="gradient-text">Every Digital Need.</span></h2>
            <p>
              No juggling five vendors. No lost context. One accountable team covering strategy,
              design, engineering, cloud and AI — with the flexibility to scale up or down as you grow.
            </p>
            <Button to="/contact" icon="arrow-right">Start a Conversation</Button>
          </div>
        )}
        <div className="why-us__list">
          {whyUs.map((item, index) => (
            <article className={`why-us__item reveal d${index}`} key={item.title}>
              <span className="why-us__icon"><Icon name={item.icon} size={21} /></span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
