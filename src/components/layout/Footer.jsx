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
            <div className="site-footer__socials" aria-label="Social media links">
              {site.socials.map((s) => {
                const iconName =
                  s.label === 'X'
                    ? 'x-social'
                    : s.label === 'Facebook'
                      ? 'facebook'
                      : s.label === 'Instagram'
                        ? 'instagram'
                        : s.label === 'LinkedIn'
                          ? 'linkedin'
                          : s.label === 'YouTube'
                            ? 'youtube'
                            : 'external-link'
                return (
                  <a
                    key={s.label}
                    className="site-footer__social"
                    data-social={iconName}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                  >
                    <Icon name={iconName} size={18} />
                  </a>
                )
              })}
            </div>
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
          <span className="site-footer__copy">© {new Date().getFullYear()} {site.brandName}. All rights reserved.</span>
          <span className="site-footer__location">{site.location}</span>
          <div className="site-footer__bottom-links">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
