import { Link } from 'react-router-dom'
import { site } from '../../data/site'

/** Full SpinUp logo lockup supplied by the client. */
export default function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`.trim()} aria-label={`${site.brand} home`}>
      <img className="brand__logo" src="/assets/spinup-logo.png" alt={`${site.brand} logo`} />
    </Link>
  )
}
