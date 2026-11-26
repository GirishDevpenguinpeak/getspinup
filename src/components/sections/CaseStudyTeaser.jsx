import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { caseStudies } from '../../data/caseStudies'

export default function CaseStudyTeaser() {
  const featured = caseStudies.filter((study) => study.featured).slice(0, 3)

  return (
    <section className="section case-teaser">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Proof, Not Promises."
          highlight="See What We’ve Built."
          subtitle="A few recent wins from local businesses we helped get found on Google and in AI answers."
        />
        <div className="case-teaser__grid">
          {featured.map((study, index) => (
            <Link className={`case-teaser__card reveal d${index}`} to={`/case-studies/${study.slug}`} key={study.slug}>
              <span className="case-teaser__category">{study.categoryLabel}</span>
              <h3>{study.title}</h3>
              <p>{study.summary}</p>
              <div className="case-teaser__results">
                {study.results.map((result) => (
                  <span key={result.label}><strong>{result.value}</strong><small>{result.label}</small></span>
                ))}
              </div>
              <span className="case-teaser__link">Read case study <Icon name="arrow-up-right" size={15} /></span>
            </Link>
          ))}
        </div>
        <div className="case-teaser__footer reveal">
          <Link to="/case-studies" className="btn btn--ghost">View all case studies <Icon name="arrow-right" size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
