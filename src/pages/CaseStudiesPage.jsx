import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import Icon from '../components/ui/Icon'
import Button from '../components/ui/Button'
import { caseStudies, caseStudyCategories } from '../data/caseStudies'

function CaseStudyCard({ study, index }) {
  return (
    <Link to={`/case-studies/${study.slug}`} className={`case-card reveal d${index % 3}`}>
      <div className="case-card__top">
        <span className="case-card__category">{study.categoryLabel}</span>
        <span className="case-card__year">{study.year}</span>
      </div>
      <h2>{study.title}</h2>
      <p className="case-card__client"><Icon name="map-pin" size={14} /> {study.client} · {study.industry}</p>
      <p className="case-card__summary">{study.summary}</p>
      <div className="case-card__results">
        {study.results.map((result) => (
          <div key={result.label}><strong>{result.value}</strong><span>{result.label}</span></div>
        ))}
      </div>
      <span className="case-card__link">View case study <Icon name="arrow-up-right" size={16} /></span>
    </Link>
  )
}

export default function CaseStudiesPage() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? caseStudies : caseStudies.filter((study) => study.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Case"
        highlight="Studies."
        subtitle={`Real searches, real constraints, measurable outcomes. Browse ${caseStudies.length} SEO case studies across local search, AI visibility, content and conversion.`}
      />

      <section className="section case-page">
        <div className="container">
          <div className="case-filters" role="group" aria-label="Filter case studies">
            <Icon name="filter" size={16} className="case-filters__icon" />
            {caseStudyCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={`case-filter ${filter === category.id ? 'is-active' : ''}`}
                onClick={() => setFilter(category.id)}
                aria-pressed={filter === category.id}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="case-grid">
            {visible.map((study, index) => <CaseStudyCard study={study} index={index} key={study.slug} />)}
          </div>
        </div>
      </section>

      <section className="case-page__cta">
        <div className="container">
          <h2>Your Project Could Be <span className="gradient-text">Next.</span></h2>
          <p>Tell us what you’re building and we’ll show you how we’d approach it.</p>
          <Button to="/contact" icon="arrow-right">Start a Conversation</Button>
        </div>
      </section>
    </>
  )
}
