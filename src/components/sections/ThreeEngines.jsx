import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { threeEngines } from '../../data/growth'

export default function ThreeEngines() {
  return (
    <section className="section three-engines" id="three-engines">
      <div className="container">
        <SectionHeading
          title="Three Engines."
          highlight="One Growth Partner."
          subtitle={(
            <>
              {threeEngines.subtitle}
              <span className="three-engines__intro">{threeEngines.intro}</span>
            </>
          )}
        />

        <div className="three-engines__grid">
          {threeEngines.engines.map((engine, index) => (
            <article className={`three-engines__card reveal d${index + 1}`} key={engine.number}>
              <span className="three-engines__icon"><Icon name={engine.icon} size={22} /></span>
              <span className="three-engines__label">{engine.number} — {engine.label}</span>
              <h3>{engine.title}</h3>
              <p>{engine.text}</p>
              <ul className="three-engines__tags">
                {engine.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="three-engines__close reveal">
          <h3>Integrated by Design. <span className="gradient-text">Built for Growth.</span></h3>
          <p>{threeEngines.closing}</p>
        </div>
      </div>
    </section>
  )
}
