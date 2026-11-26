import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { engagementModels } from '../../data/engagement'

export default function Engagement({ showHeading = true }) {
  return (
    <section className="section engagement" id="why-us">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="Engagement models"
            title="Work With Us"
            highlight="Your Way"
            subtitle="Pick the model that fits your stage — then change it as your product and team grow."
          />
        )}
        <div className="engagement-grid">
          {engagementModels.map((model, index) => (
            <article className={`engagement-card reveal d${index}`} key={model.id}>
              <span className="engagement-card__tag">{model.tag}</span>
              <span className="engagement-card__icon"><Icon name={model.icon} size={22} /></span>
              <h3>{model.title}</h3>
              <p>{model.description}</p>
              <ul>
                {model.points.map((point) => <li key={point}><Icon name="check-circle" size={15} />{point}</li>)}
              </ul>
              <Link to="/case-studies" className="engagement-card__link">
                See it in action <Icon name="arrow-up-right" size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
