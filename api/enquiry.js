import nodemailer from 'nodemailer'
import { site } from '../src/data/site.js'

const fields = {
  fullName: ['Full name', 200],
  company: ['Company', 200],
  email: ['Email', 254],
  phone: ['Phone', 80],
  service: ['Service', 200],
  message: ['Project details', 5000],
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false })
  }

  const enquiry = {}
  for (const [name, [, maxLength]] of Object.entries(fields)) {
    const value = req.body?.[name] ?? ''
    if (typeof value !== 'string' || value.length > maxLength) {
      return res.status(400).json({ ok: false })
    }
    enquiry[name] = value.trim()
  }

  if (!enquiry.fullName || !enquiry.service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return res.status(400).json({ ok: false })
  }

  const { ENQUIRY_SMTP_PASSWORD } = process.env
  if (!ENQUIRY_SMTP_PASSWORD) {
    console.error('Missing enquiry SMTP password')
    return res.status(503).json({ ok: false })
  }

  try {
    const transport = nodemailer.createTransport({
      host: 'secure.emailsrvr.com',
      port: 465,
      secure: true,
      auth: { user: site.email, pass: ENQUIRY_SMTP_PASSWORD },
      dnsTimeout: 5000,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    })
    await transport.sendMail({
      from: site.email,
      to: site.email,
      replyTo: { address: enquiry.email },
      subject: 'New Spin Up website enquiry',
      text: Object.entries(fields)
        .map(([name, [label]]) => `${label}: ${enquiry[name] || 'Not provided'}`)
        .join('\n\n'),
    })
    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Enquiry SMTP send failed', error.code || error.name)
  }

  return res.status(502).json({ ok: false })
}
