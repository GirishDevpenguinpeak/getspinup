import Button from './Button'

/** Shared hero for every dedicated page. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  backTo = '/',
  backLabel = 'Back to home',
  children,
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__top">
          <span className="section-tag"><span className="section-tag__dot" /> {eyebrow}</span>
          <Button
            to={backTo}
            variant="ghost"
            size="sm"
            icon="arrow-left"
            iconPosition="left"
            className="page-hero__back"
          >
            {backLabel}
          </Button>
        </div>

        <h1>{title}{highlight && <> <span className="gradient-text">{highlight}</span></>}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}
