import Button from '../ui/Button'
import { site } from '../../data/site'

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <span className="section-tag"><span className="section-tag__dot" /> Let’s build</span>
        <h2>Have An Idea?<br /><span className="gradient-text">Let’s Make It Real.</span></h2>
        <p>Tell us what you’re building. We’ll listen, ask the right questions and send you an honest estimate within 24 hours.</p>
        <div className="final-cta__actions">
          <Button to={site.bookingUrl} icon="arrow-right">Book Free Consultation</Button>
          <Button to="/case-studies" variant="ghost" icon="arrow-up-right">See Our Work</Button>
        </div>
      </div>
    </section>
  )
}
