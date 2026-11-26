import Icon from '../ui/Icon'
import Button from '../ui/Button'
import { site } from '../../data/site'
import { serviceCategories } from '../../data/services'
import { useContactForm } from '../../hooks/useContactForm'

function Field({ label, name, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p className="field__error" role="alert">{error}</p>}
    </div>
  )
}

export default function Contact({ showHeading = true }) {
  const { values, errors, submitted, handleChange, handleSubmit, reset } = useContactForm()

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div className={`contact__info reveal ${showHeading ? '' : 'contact__info--compact'}`.trim()}>
          {showHeading && (
            <>
              <span className="section-tag"><span className="section-tag__dot" /> Get started</span>
              <h2>Tell Us About<br /><span className="gradient-text">Your Project.</span></h2>
              <p>
                Share a few details and we’ll come back with smart questions, an honest recommendation
                and a cost estimate within 24 hours — no pressure, no obligation.
              </p>
            </>
          )}
          <ul className="contact__perks">
            <li><Icon name="clock" size={18} /> Response within 24 hours</li>
            <li><Icon name="shield" size={18} /> NDA before we discuss details</li>
            <li><Icon name="globe" size={18} /> Working with clients in 15+ countries</li>
          </ul>
          <div className="contact__direct">
            <a href={`mailto:${site.email}`}><Icon name="mail" size={16} /> {site.email}</a>
            <a href={`tel:${site.phone}`}><Icon name="phone" size={16} /> {site.phone}</a>
          </div>
        </div>

        <div className="contact__form-wrap reveal d1">
          {submitted ? (
            <div className="form-success" role="status">
              <span className="form-success__icon"><Icon name="check-circle" size={30} /></span>
              <h3>Message received!</h3>
              <p>Thanks {values.fullName.split(' ')[0]} — we’ve saved your details and will be in touch within 24 hours.</p>
              <Button variant="ghost" onClick={reset}>Send another message</Button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <Field label="Full name" name="fullName" required error={errors.fullName}>
                  <input id="fullName" name="fullName" value={values.fullName} onChange={handleChange} placeholder="Jane Doe" />
                </Field>
                <Field label="Company name" name="company">
                  <input id="company" name="company" value={values.company} onChange={handleChange} placeholder="Acme Studio" />
                </Field>
              </div>
              <div className="form-row">
                <Field label="Email" name="email" required error={errors.email}>
                  <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="jane@company.com" />
                </Field>
                <Field label="Phone" name="phone">
                  <input id="phone" name="phone" value={values.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                </Field>
              </div>
              <Field label="Service you need" name="service" required error={errors.service}>
                <select id="service" name="service" value={values.service} onChange={handleChange}>
                  <option value="">Select a service category</option>
                  {serviceCategories.map((category) => <option key={category.id} value={category.title}>{category.title}</option>)}
                </select>
              </Field>
              <Field label="Tell us about your project" name="message">
                <textarea id="message" name="message" value={values.message} onChange={handleChange} placeholder="What are you building, and what does success look like?" />
              </Field>
              <Button type="submit" icon="send" className="btn--block">Send Message</Button>
              <p className="contact__disclaimer">
                Demo form — submissions are saved in this browser only. Connect an API or form service to receive real leads.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
