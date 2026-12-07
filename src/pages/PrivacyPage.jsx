import SectionHeading from '../components/ui/SectionHeading'

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <div className="page-hero__top">
              <SectionHeading eyebrow="Legal" title="Privacy Policy" />
            </div>
            <h1 className="sr-only">Privacy Policy</h1>
            <p>
              This Privacy Policy explains how SpinUp biz collects, uses, and protects your information when you use our
              website or services.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="reveal" style={{ display: 'grid', gap: 'var(--space-6)' }}>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>1. Information we collect</h2>
              <p style={{ color: 'var(--muted)' }}>
                We may collect contact details (like name, email, phone), project information you submit, and basic
                analytics data to improve our site.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>2. How we use information</h2>
              <p style={{ color: 'var(--muted)' }}>
                We use information to respond to inquiries, deliver services, communicate updates, and improve our
                offerings. We do not sell your personal information.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>3. Sharing</h2>
              <p style={{ color: 'var(--muted)' }}>
                We may share information with trusted vendors/tools needed to operate our business (e.g. hosting, email),
                only as necessary and with appropriate safeguards.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>4. Contact</h2>
              <p style={{ color: 'var(--muted)' }}>
                For privacy questions, email{' '}
                <a href="mailto:simon@getspinup.biz">simon@getspinup.biz</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}