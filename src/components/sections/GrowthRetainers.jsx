import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import EnquireToast from '../ui/EnquireToast'
import useIsMobile from '../../hooks/useIsMobile'
import { growthRetainers } from '../../data/growth'

export default function GrowthRetainers() {
  const [openIndex, setOpenIndex] = useState(null)
  const [notice, setNotice] = useState(null)
  const isMobile = useIsMobile()

  return (
    <section className="section growth-retainers" id="growth-retainers">
      <div className="container">
        <SectionHeading
          title="Growth Management Agency"
          subtitle="Monthly plans to keep testing, refining, and scaling what works."
        />
        <div className="growth-retainer__grid">
          {growthRetainers.map((plan, index) => {
            const mobileOpen = openIndex === index
            const isOpen = !isMobile || mobileOpen
            const panelId = `retainer-details-${index}`
            return (
              <article
                className={`growth-retainer growth-retainer--${plan.tone} reveal d${index + 1} ${isMobile ? 'is-collapsible' : ''} ${isOpen ? 'is-open' : ''}`}
                key={plan.name}
              >
                <div className="growth-retainer__action">
                  <button
                    type="button"
                    className="growth-retainer__plus"
                    aria-label={isMobile ? `View ${plan.name} details and contact options` : `Enquire about ${plan.name}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    title={isMobile ? 'View details and contact options' : 'Enquire about this plan'}
                    onClick={() => {
                      if (isMobile) setOpenIndex(mobileOpen ? null : index)
                      setNotice(plan.name)
                    }}
                  >
                    <Icon name="plus" size={19} />
                  </button>
                  <span className="growth-card__hint">
                    {isMobile ? (mobileOpen ? 'Hide details' : 'View details') : 'Enquire'}
                  </span>
                </div>
                <span className="growth-retainer__label">{plan.label}</span>
                <h3>{plan.name}</h3>
                <p className="growth-retainer__price">{plan.price}</p>
                <div id={panelId} className={`growth-retainer__panel ${isOpen ? 'is-open' : ''}`}>
                  <p className="growth-retainer__text">{plan.text}</p>
                </div>
                <p className="growth-retainer__note">{plan.note}</p>
              </article>
            )
          })}
        </div>
      </div>
      <EnquireToast item={notice} onClose={() => setNotice(null)} />
    </section>
  )
}
