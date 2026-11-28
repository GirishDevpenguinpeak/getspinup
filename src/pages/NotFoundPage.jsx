import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="gradient-text not-found__code">404</span>
        <h1>Page not found</h1>
        <p>The page you’re looking for doesn’t exist or may have moved.</p>
        <div className="not-found__actions">
          <Button to="/case-studies" icon="arrow-up-right">View case studies</Button>
          <Button to="/services" variant="ghost" icon="layers">Explore services</Button>
        </div>
      </div>
    </section>
  )
}
