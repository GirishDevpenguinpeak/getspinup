import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import EnquireToast from '../ui/EnquireToast'
import useIsMobile from '../../hooks/useIsMobile'
import { growthAddons } from '../../data/growth'

function AddonText({ text, highlight }) {
  if (!highlight) return text
  const start = text.indexOf(highlight.phrase)
  if (start === -1) return text
  const end = start + highlight.phrase.length
  return (
    <>
      {text.slice(0, start)}
      <a className="growth-addon__link" href={highlight.href}>
        <strong>{highlight.phrase}</strong>
      </a>
      {text.slice(end)}
    </>
  )
}

export default function GrowthAddons() {
  const [openIndex, setOpenIndex] = useState(null)
  const [notice, setNotice] = useState(null)
  const isMobile = useIsMobile()

  return (
    <section className="section growth-addons" id="growth-addons">
      <div className="container">
        <SectionHeading
          title="Accelerate Your Growth"
          subtitle="Bolt on additional capabilities to test faster and scale smarter."
        />
        <div className="growth-addons__grid">
          {growthAddons.map((addon, index) => {
            const mobileOpen = openIndex === index
            const isOpen = !isMobile || mobileOpen
            const panelId = `addon-details-${index}`
            return (
              <article
                className={`growth-addon reveal d${(index % 4) + 1} ${addon.wide ? 'growth-addon--wide' : ''} ${isMobile ? 'is-collapsible' : ''} ${isOpen ? 'is-open' : ''}`}
                key={addon.title}
              >
                <div className="growth-addon__head">
                  <span className="growth-addon__icon"><Icon name={addon.icon} size={20} /></span>
                </div>
                <div className="growth-addon__copy">
                  <h3>{addon.title}</h3>
                  <div id={panelId} className={`growth-addon__panel ${isOpen ? 'is-open' : ''}`}>
                    <p><AddonText text={addon.text} highlight={addon.highlight} /></p>
                  </div>
                </div>
                <div className="growth-addon__foot">
                  {addon.price ? <strong className="growth-addon__price">{addon.price}</strong> : null}
                  <div className="growth-addon__action">
                    <span className="growth-card__hint">
                      {isMobile ? (mobileOpen ? 'Hide details' : 'View details') : 'Enquire'}
                    </span>
                    <button
                      type="button"
                      className="growth-addon__plus"
                      aria-label={isMobile ? `View ${addon.title} details and contact options` : `Enquire about ${addon.title}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      title={isMobile ? 'View details and contact options' : 'Enquire about this module'}
                      onClick={() => {
                        if (isMobile) setOpenIndex(mobileOpen ? null : index)
                        setNotice(addon.title)
                      }}
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <EnquireToast item={notice} onClose={() => setNotice(null)} />
    </section>
  )
}
