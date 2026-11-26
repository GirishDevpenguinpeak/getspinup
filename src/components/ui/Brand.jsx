import { Link } from 'react-router-dom'
import { site } from '../../data/site'

/** Exact logo lockup: spiral mark + gradient "SPIN" + plain "UP". */
export default function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`.trim()} aria-label={`${site.brand} home`}>
      <img className="brand__logo" src="/assets/spiral-logo-Cqg5SCPz.png" alt="SpinUp logo" width="32" height="32" />
      <span className="brand__text">
        <span className="brand__gradient">SPIN</span>UP
      </span>
    </Link>
  )
}
