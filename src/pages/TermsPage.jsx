import SectionHeading from '../components/ui/SectionHeading'

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__content">
            <div className="page-hero__top">
              <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
            </div>
            <h1 className="sr-only">Terms &amp; Conditions</h1>
            <p>
              These terms outline the basics of working with SpinUp biz. By using our website or engaging our services,
              you agree to these terms.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="reveal" style={{ display: 'grid', gap: 'var(--space-6)' }}>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>1. Services</h2>
              <p style={{ color: 'var(--muted)' }}>
                SpinUp biz provides technology services including (but not limited to) web and mobile development,
                design, cloud, and consulting. Scope, timelines, and pricing are confirmed in writing (proposal/SOW)
                before work begins.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>2. Client responsibilities</h2>
              <p style={{ color: 'var(--muted)' }}>
                You agree to provide accurate information, timely feedback, and required assets/access needed to deliver
                the project. Delays in inputs may affect timelines.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>3. Payments</h2>
              <p style={{ color: 'var(--muted)' }}>
                Payment terms are defined in your proposal/invoice. Unless stated otherwise, invoices are due as
                specified. Late payments may pause work.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>4. Confidentiality</h2>
              <p style={{ color: 'var(--muted)' }}>
                We respect confidential information shared for the purpose of delivering services. Mutual NDA can be
                signed on request.
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 'var(--space-2)' }}>5. Contact</h2>
              <p style={{ color: 'var(--muted)' }}>
                Questions about these terms? Email us at{' '}
                <a href="mailto:simon@getspinup.biz">simon@getspinup.biz</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}