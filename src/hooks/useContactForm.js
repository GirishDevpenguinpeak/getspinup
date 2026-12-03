import { useState } from 'react'

const EMPTY_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.service) errors.service = 'Please choose a service.'
  return errors
}

export function useContactForm() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    setSubmitError('')
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSending(true)
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error('Enquiry could not be sent')
      }
      setSubmitted(true)
    } catch {
      setSubmitError('We couldn’t send your message. Please try again or use the email link on this page.')
    } finally {
      setSending(false)
    }
  }

  const reset = () => {
    setValues(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
  }

  return { values, errors, submitted, sending, submitError, handleChange, handleSubmit, reset }
}
