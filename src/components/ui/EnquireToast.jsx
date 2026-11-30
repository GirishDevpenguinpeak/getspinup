import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function EnquireToast({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const timer = window.setTimeout(onClose, 9000)
    return () => window.clearTimeout(timer)
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="enquire-toast" role="status" aria-live="polite">
      <span className="enquire-toast__icon"><Icon name="sparkles" size={20} /></span>
      <div className="enquire-toast__copy">
        <strong>{item}</strong>
        <p>Want this added to your stack? Tell us what you need on the contact form.</p>
        <Link to="/contact" className="enquire-toast__link" onClick={onClose}>
          Go to contact form <Icon name="arrow-right" size={14} />
        </Link>
      </div>
      <button type="button" className="enquire-toast__close" onClick={onClose} aria-label="Dismiss notification">
        <Icon name="x" size={16} />
      </button>
    </div>
  )
}
