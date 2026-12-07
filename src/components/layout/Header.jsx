import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/navigation'
import { site } from '../../data/site'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import Brand from '../ui/Brand'
import ThemeToggle from '../ui/ThemeToggle'

const navClass = (base) => ({ isActive }) => `${base}${isActive ? ' active' : ''}`

export default function Header() {
  const scrolled = useScrollPosition()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMenuOpen(false), [pathname])

  const renderLink = (link, className, onClick) => (
    <NavLink
      key={link.label}
      to={link.to}
      end={link.to === '/'}
      className={navClass(className)}
      onClick={onClick}
    >
      {link.label}
      {link.external && <Icon name="arrow-up-right" size={13} className="nav-link__external" />}
    </NavLink>
  )

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container site-header__inner">
        <Brand />

        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map((link) => renderLink(link, 'site-nav__link'))}
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <Button to={site.bookingUrl} icon="arrow-up-right" className="header-cta">Let’s Talk</Button>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={21} />
          </button>
        </div>
      </div>

      <nav className="mobile-menu" aria-label="Mobile navigation">
        {navLinks.map((link) => renderLink(link, 'mobile-menu__link', () => setMenuOpen(false)))}
        <div className="mobile-menu__actions">
          <ThemeToggle />
          <Button to={site.bookingUrl} icon="arrow-up-right" className="mobile-menu__cta">Let’s Talk</Button>
        </div>
      </nav>
    </header>
  )
}
