import Icon from '../ui/Icon'
import { trustBadges } from '../../data/site'

export default function TrustBar() {
  return (
    <>
      <section className="trust-bar" aria-label="Trust signals">
        <div className="container trust-bar__grid">
          {trustBadges.map((badge) => (
            <div className="trust-bar__item reveal" key={badge.label}>
              <span className="trust-bar__icon"><Icon name={badge.icon} size={20} /></span>
              <span><strong>{badge.label}</strong><small>{badge.detail}</small></span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
