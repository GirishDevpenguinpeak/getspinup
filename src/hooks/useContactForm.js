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
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address.'
  if (!values.service) errors.service = 'Please choose a service.'
  return errors
}

/**
 * Contact form state + validation. Submissions are stored locally as a demo;
 * replace `persist` with your API call when a backend is available.
 */
export function useContactForm() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    try {
      const leads = JSON.parse(localStorage.getItem('spinup_leads') ?? '[]')
      leads.push({ ...values, submittedAt: new Date().toISOString() })
      localStorage.setItem('spinup_leads', JSON.stringify(leads))
    } catch {
      // Storage may be disabled — the confirmation still makes sense in demo mode.
    }
    setSubmitted(true)
  }

  const reset = () => {
    setValues(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
  }

  return { values, errors, submitted, handleChange, handleSubmit, reset }
}
