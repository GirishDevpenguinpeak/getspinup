import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Button from '../components/ui/Button'
import { caseStudies, caseStudyPhone, getCaseStudy } from '../data/caseStudies'
import NotFoundPage from './NotFoundPage'

function MetaItem({ icon, label, value }) {
  return (
    <div className="case-detail__meta-item">
      <Icon name={icon} size={17} />
      <span><small>{label}</small><strong>{value}</strong></span>
    </div>
  )
}

export default function CaseStudyDetailPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)

  useEffect(() => {
    if (!study) return undefined

    const previousTitle = document.title
    const descriptionTag = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionTag?.getAttribute('content')

    document.title = study.metaTitle || study.headline
    if (descriptionTag) {
      descriptionTag.setAttribute('content', study.metaDescription || study.summary)
    }

    return () => {
      document.title = previousTitle
      if (descriptionTag && previousDescription !== null) {
        descriptionTag.setAttribute('content', previousDescription)
      }
    }
  }, [study])

  if (!study) return <NotFoundPage />

  const currentIndex = caseStudies.findIndex((item) => item.slug === slug)
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length]

  return (
    <>
      <article className="case-detail">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><Icon name="chevron-right" size={13} />
            <Link to="/case-studies">Case Studies</Link><Icon name="chevron-right" size={13} />
            <span>{study.client}</span>
          </nav>

          <header className="case-detail__header reveal">
            <span className="case-card__category">{study.categoryLabel}</span>
            <h1>{study.headline}</h1>
            {study.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="case-detail__meta">
              <MetaItem icon="users" label="Client" value={study.client} />
              <MetaItem icon="map-pin" label="Location" value={study.location} />
              <MetaItem icon="layers" label="Industry" value={study.industry} />
              <MetaItem icon="clock" label="Timeline" value={study.duration} />
            </div>
          </header>

          <div className="case-detail__results reveal">
            {study.results.map((result) => (
              <div key={result.label}>
                <strong className="gradient-text">{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
          {study.dataNote && <p className="case-detail__note reveal">{study.dataNote}</p>}

          <section className="case-detail__story reveal">
            <span className="section-tag"><span className="section-tag__dot" /> Our approach</span>
            <div className="case-detail__story-grid">
              {study.story.map((block) => (
                <div className="case-detail__story-block" key={block.heading}>
                  <h2>{block.heading}</h2>
                  {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {block.bullets && (
                    <ul>
                      {block.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="case-detail__approach reveal">
            <h2>How we got there</h2>
            <div className="case-detail__approach-grid">
              {study.approach.map((step, index) => (
                <div className="case-detail__step" key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-detail__focus reveal">
            <h2>What we worked on</h2>
            <div>
              {study.focus.map((item) => <span key={item}>{item}</span>)}
            </div>
          </section>

          <section className="case-detail__cta reveal">
            <h2>{study.cta.title}</h2>
            <p>{study.cta.text}</p>
            <div className="case-detail__cta-actions">
              <a href={`tel:${caseStudyPhone.replace(/\s+/g, '')}`} className="btn btn--primary">
                <Icon name="phone" size={16} /> {caseStudyPhone}
              </a>
              <Button to="/contact" variant="ghost" icon="arrow-right">{study.cta.label}</Button>
            </div>
          </section>
        </div>
      </article>

      <section className="case-detail__next">
        <div className="container case-detail__next-inner">
          <div>
            <span>Next case study</span>
            <h2>{nextStudy.title}</h2>
          </div>
          <Link to={`/case-studies/${nextStudy.slug}`} className="btn btn--primary">
            Read next <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
