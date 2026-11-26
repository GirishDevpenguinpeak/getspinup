export default function SectionHeading({ eyebrow, title, highlight, subtitle, align = 'center', className = '' }) {
  return (
    <header className={`section-heading section-heading--${align} reveal ${className}`}>
      {eyebrow && (
        <span className="section-tag">
          <span className="section-tag__dot" />
          {eyebrow}
        </span>
      )}
      <h2>
        {title}
        {highlight && <><br /><span className="gradient-text">{highlight}</span></>}
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </header>
  )
}
