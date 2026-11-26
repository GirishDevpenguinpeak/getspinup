import { Link } from 'react-router-dom'
import { footerLinkGroups } from '../../data/navigation'
import { site } from '../../data/site'
import Icon from '../ui/Icon'
import Brand from '../ui/Brand'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Brand />
            <p>{site.description}</p>
            <a className="site-footer__contact" href={`mailto:${site.email}`}><Icon name="mail" size={15} />{site.email}</a>
            <a className="site-footer__contact" href={`tel:${site.phone}`}><Icon name="phone" size={15} />{site.phone}</a>
          </div>

          {footerLinkGroups.map((group) => (
            <div className="site-footer__col" key={group.heading}>
              <h5>{group.heading}</h5>
              {group.links.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
            </div>
          ))}

          <div className="site-footer__col">
            <h5>Services</h5>
            <Link to="/services">Mobile Apps</Link>
            <Link to="/services">Web Development</Link>
            <Link to="/services">Shopify</Link>
            <Link to="/services">AI Services</Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {site.brandName}. All rights reserved.</span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  )
}
