import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Button from '../components/ui/Button'
import Contact from '../components/sections/Contact'
import { caseStudies, caseStudyLaptopFrame, caseStudyPhone, getCaseStudy } from '../data/caseStudies'
import NotFoundPage from './NotFoundPage'

const resultIcons = ['trending-up', 'chart-column', 'sparkles']
const approachIcons = ['search', 'sparkles', 'chart']

function MetaItem({ icon, label, value }) {
  return (
    <div className="case-detail__meta-item">
      <Icon name={icon} size={18} />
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
  const initials = study.client
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <article className="case-detail">
        <div className="container">
          <div className="case-detail__topbar">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><Icon name="chevron-right" size={13} />
              <Link to="/case-studies">Case Studies</Link><Icon name="chevron-right" size={13} />
              <span>{study.client}</span>
            </nav>
            <Button
              to="/case-studies"
              variant="ghost"
              size="sm"
              icon="arrow-left"
              iconPosition="left"
              className="case-detail__back"
            >
              Back to case studies
            </Button>
          </div>

          <header className="case-detail__hero reveal">
            <div className="case-detail__hero-copy">
              <div className="case-detail__hero-label">
                <span className="case-detail__case-no">Case file / {study.year}</span>
                <span className="case-card__category">{study.categoryLabel}</span>
              </div>
              <h1>{study.headline}</h1>
              {study.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="case-detail__meta">
                <MetaItem icon="users" label="Client" value={study.client} />
                <MetaItem icon="map-pin" label="Location" value={study.location} />
                <MetaItem icon="layers" label="Industry" value={study.industry} />
                <MetaItem icon="clock" label="Timeline" value={study.duration} />
              </div>
            </div>

            <figure className="case-detail__hero-visual">
              <span className="case-detail__visual-grid" aria-hidden="true" />
              <span className="case-detail__initials" aria-hidden="true">{initials}</span>
              <span className="case-detail__orbit case-detail__orbit--one" aria-hidden="true" />
              <span className="case-detail__orbit case-detail__orbit--two" aria-hidden="true" />

              <div className="case-detail__image-frame">
                <img src={study.image} alt={`${study.client} case study`} />
                <span className="case-detail__image-scan" aria-hidden="true" />
              </div>

              <figcaption className="case-detail__chip case-detail__chip--one">
                <Icon name="trending-up" size={16} />
                <span><strong>{study.results[0].value}</strong><small>{study.results[0].label}</small></span>
              </figcaption>
              <figcaption className="case-detail__chip case-detail__chip--two">
                <Icon name="sparkles" size={16} />
                <span>
                  <strong>{study.results[2]?.value || study.results[1].value}</strong>
                  <small>{study.results[2]?.label || study.results[1].label}</small>
                </span>
              </figcaption>
            </figure>
          </header>

          <div className="case-detail__quick-cta reveal">
            <p><Icon name="chart" size={18} /> Search performance &amp; AI features growth</p>
            <div>
              <a href={`tel:${caseStudyPhone.replace(/\s+/g, '')}`} className="btn btn--ghost">
                <Icon name="phone" size={16} /> {caseStudyPhone}
              </a>
              <Button to="/contact" variant="primary" icon="arrow-right">Start your project</Button>
            </div>
          </div>

          <section className="section case-detail__results" aria-label="Case study results">
            <div className="case-detail__section-head reveal">
              <div>
                <span className="section-tag"><span className="section-tag__dot" /> Verified results</span>
                <h2>The results</h2>
              </div>
              <p>Growth you can measure.</p>
            </div>
            <div className="case-detail__results-grid">
              {study.results.map((result, index) => (
                <div className={`case-detail__result reveal d${index + 1}`} key={result.label}>
                  <span className="case-detail__result-index" aria-hidden="true">0{index + 1}</span>
                  <span className="case-detail__result-icon"><Icon name={resultIcons[index]} size={22} /></span>
                  <strong className="gradient-text">{result.value}</strong>
                  <span className="case-detail__result-label">{result.label}</span>
                  <i className="case-detail__result-line" aria-hidden="true" />
                </div>
              ))}
            </div>
            {study.dataNote && <p className="case-detail__note reveal">{study.dataNote}</p>}

            <div className="case-detail__chart reveal d2">
              <div className="case-detail__chart-shell">
                <header className="case-detail__chart-head">
                  <div className="case-detail__chart-title">
                    <span className="case-detail__chart-logo"><Icon name="zap" size={15} /></span>
                    <span><strong>Growth trajectory</strong><small>Search · AI · Content</small></span>
                  </div>
                  <span className="case-detail__chart-status"><i /> Live snapshot</span>
                </header>

                <div className="case-detail__chart-metrics">
                  {study.results.map((result, index) => (
                    <div className={`case-detail__chart-metric case-detail__chart-metric--${index}`} key={result.label}>
                      <span><Icon name={resultIcons[index]} size={14} /> {result.label}</span>
                      <strong>{result.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="case-detail__chart-plot">
                  <div className="case-detail__chart-y" aria-hidden="true"><span>High</span><span>Mid</span><span>Low</span></div>
                  <svg className="case-detail__chart-svg" viewBox="0 0 640 180" role="img" aria-label="Growth trajectory across the engagement">
                    <defs>
                      <linearGradient id={`case-area-${study.slug}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--brand-gold)" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="var(--brand-red)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <g className="case-detail__chart-grid">
                      <line x1="0" y1="38" x2="640" y2="38" />
                      <line x1="0" y1="92" x2="640" y2="92" />
                      <line x1="0" y1="146" x2="640" y2="146" />
                    </g>
                    <g className="case-detail__chart-bars" aria-hidden="true">
                      {[52, 68, 60, 84, 78, 102, 94, 122, 116, 142].map((height, index) => (
                        <rect
                          key={index}
                          x={22 + index * 60}
                          y={170 - height}
                          width="11"
                          height={height}
                          rx="5.5"
                          style={{ animationDelay: `${0.2 + index * 0.07}s` }}
                        />
                      ))}
                    </g>
                    <path
                      className="case-detail__chart-area"
                      d="M10,142 C96,136 150,120 222,112 C294,104 350,84 422,70 C494,56 552,34 624,24 L624,170 L10,170 Z"
                      fill={`url(#case-area-${study.slug})`}
                    />
                    <path
                      className="case-detail__chart-line"
                      d="M10,142 C96,136 150,120 222,112 C294,104 350,84 422,70 C494,56 552,34 624,24"
                      fill="none"
                    />
                    <line className="case-detail__chart-guide" x1="624" y1="24" x2="624" y2="170" />
                    <circle className="case-detail__chart-pulse" cx="624" cy="24" r="13" />
                    <circle className="case-detail__chart-dot" cx="624" cy="24" r="6" />
                  </svg>
                </div>
                <div className="case-detail__chart-x" aria-hidden="true"><span>Start</span><span>Mid</span><span>Now</span></div>

                <footer className="case-detail__chart-foot">
                  <span><Icon name="check-circle" size={14} /> Verified from Google reports</span>
                  <span>{study.duration}</span>
                </footer>
              </div>
            </div>
          </section>

          {study.screenImage && (
            <section className="section case-detail__showcase">
              <div className="case-detail__section-head reveal">
                <div>
                  <span className="section-tag"><span className="section-tag__dot" /> Website preview</span>
                  <h2>{study.client} in action</h2>
                </div>
              </div>
              <div
                className="case-detail__browser reveal d1"
                tabIndex={0}
                aria-label={`${study.client} website preview — hover or focus to scroll through the full screenshot`}
              >
                <div className="case-detail__browser-screen">
                  <img className="case-detail__browser-laptop" src={caseStudyLaptopFrame} alt={`${study.client} website preview`} />
                  <div
                    className="case-detail__browser-window"
                    style={{ backgroundImage: `url("${study.screenImage}")` }}
                    aria-hidden="true"
                  />
                  <div className="case-detail__hover-cue" aria-hidden="true">
                    <span className="case-detail__cue-orbit" />
                    <span className="case-detail__cue-badge">
                      <Icon name="mouse-pointer" size={18} />
                      Hover me
                    </span>
                    <span className="case-detail__cue-scroll">
                      <Icon name="mouse" size={18} />
                      <Icon name="chevron-down" size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="section case-detail__story-section">
            <div className="case-detail__section-head reveal">
              <div>
                <span className="section-tag"><span className="section-tag__dot" /> Case story</span>
                <h2>Our approach</h2>
              </div>
              <p>What happened, and why it worked.</p>
            </div>
            <div className="case-detail__story-grid">
              {study.story.map((block, index) => (
                <article
                  className={`case-detail__story-block reveal d${(index % 3) + 1} ${index === 0 ? 'is-lead' : ''}`}
                  key={block.heading}
                >
                  <span className="case-detail__story-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h2>{block.heading}</h2>
                  {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {block.bullets && (
                    <ul>
                      {block.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="section case-detail__approach">
            <div className="case-detail__section-head reveal">
              <div>
                <span className="section-tag"><span className="section-tag__dot" /> Step by step</span>
                <h2>How we got there</h2>
              </div>
            </div>
            <div className="case-detail__approach-grid">
              {study.approach.map((step, index) => (
                <article className={`case-detail__step reveal d${index + 1}`} key={step.title}>
                  <span className="case-detail__step-num" aria-hidden="true">0{index + 1}</span>
                  <span className="case-detail__step-icon"><Icon name={approachIcons[index]} size={21} /></span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section case-detail__focus">
            <div className="case-detail__section-head reveal">
              <div>
                <span className="section-tag"><span className="section-tag__dot" /> Scope of work</span>
                <h2>What we worked on</h2>
              </div>
            </div>
            <div className="case-detail__focus-list reveal">
              {study.focus.map((item) => (
                <span key={item}><Icon name="check" size={14} strokeWidth={2.4} /> {item}</span>
              ))}
            </div>
          </section>

          <section className="section case-detail__cta reveal">
            <span className="case-detail__cta-kicker">Ready when you are</span>
            <h2>{study.cta.title}</h2>
            <p>{study.cta.text}</p>
            <div className="case-detail__cta-actions">
              <a href={`tel:${caseStudyPhone.replace(/\s+/g, '')}`} className="btn btn--primary">
                <Icon name="phone" size={16} /> {caseStudyPhone}
              </a>
              <Button to="/contact" variant="ghost" icon="arrow-right">{study.cta.label}</Button>
            </div>
            <span className="case-detail__cta-glow" aria-hidden="true" />
          </section>

          <section className="section case-detail__quote">
            <div className="case-detail__section-head reveal">
              <div>
                <span className="section-tag"><span className="section-tag__dot" /> Get a free quote</span>
                <h2>Let’s Talk About Your Growth.</h2>
              </div>
              <p>Complete the form below and get your quote in 24 hours.</p>
            </div>
            <Contact showHeading={false} />
          </section>
        </div>
      </article>

      <section className="section case-detail__next">
        <div className="container case-detail__next-inner">
          <Link to={`/case-studies/${nextStudy.slug}`} className="case-detail__next-link reveal">
            <span className="case-detail__next-thumb">
              <img src={nextStudy.image} alt="" />
            </span>
            <span className="case-detail__next-copy">
              <span>Next case study</span>
              <h2>{nextStudy.title}</h2>
            </span>
          </Link>
          <Link to={`/case-studies/${nextStudy.slug}`} className="btn btn--primary">
            Read next <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
