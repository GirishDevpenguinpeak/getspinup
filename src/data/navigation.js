/** Every nav item is a real route — no hash scrolling. */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Case Study', to: '/case-studies', external: true },
  { label: 'Why Us', to: '/why-us' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const footerLinkGroups = [
  {
    heading: 'Company',
    links: [
      { label: 'Our Services', to: '/services' },
      { label: 'Our Process', to: '/process' },
      { label: 'Case Studies', to: '/case-studies' },
      { label: 'Why Us', to: '/why-us' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', to: '/contact' },
      { label: 'Schedule Consultation', to: '/contact' },
    ],
  },
]
