import { Link } from 'react-router-dom'
import Icon from './Icon'

/**
 * Polymorphic button: pass `to` for router links, `href` for external/anchor links,
 * or neither for a native <button>.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon,
  iconPosition = 'right',
  className = '',
  ...props
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim()
  const content = (
    <>
      {icon && iconPosition === 'left' && <Icon name={icon} size={16} strokeWidth={2.2} />}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <Icon name={icon} size={16} strokeWidth={2.2} />}
    </>
  )

  if (to && /^https?:\/\//i.test(to)) {
    return <a href={to} className={classes} {...props}>{content}</a>
  }
  if (to) {
    return <Link to={to} className={classes} {...props}>{content}</Link>
  }
  if (href) {
    return <a href={href} className={classes} {...props}>{content}</a>
  }
  return <button type="button" className={classes} {...props}>{content}</button>
}
