import { totalServices } from './services'

/** Small, page-specific animation configs for the shared PageHero banner. */
export const heroVisuals = {
  services: {
    icon: 'layers',
    label: 'Service map',
    stat: String(totalServices),
    statLabel: 'specialized services',
    nodes: [
      { icon: 'smartphone', label: 'Mobile' },
      { icon: 'globe', label: 'Web' },
      { icon: 'brain', label: 'AI' },
      { icon: 'cloud', label: 'Cloud' },
    ],
  },
  process: {
    icon: 'workflow',
    label: 'Delivery flow',
    stat: '2 weeks',
    statLabel: 'per sprint',
    nodes: [
      { icon: 'search', label: 'Discover' },
      { icon: 'palette', label: 'Design' },
      { icon: 'code', label: 'Build' },
      { icon: 'rocket', label: 'Launch' },
    ],
  },
  caseStudies: {
    icon: 'trending-up',
    label: 'Measured growth',
    stat: '+240%',
    statLabel: 'organic users',
    nodes: [
      { icon: 'search', label: 'SEO' },
      { icon: 'sparkles', label: 'AI answers' },
      { icon: 'chart', label: 'Traffic' },
      { icon: 'target', label: 'Conversions' },
    ],
  },
  whyUs: {
    icon: 'shield',
    label: 'Why teams choose us',
    stat: '4.9/5',
    statLabel: 'client rating',
    nodes: [
      { icon: 'users', label: 'One team' },
      { icon: 'zap', label: 'Fast' },
      { icon: 'globe', label: 'Global' },
      { icon: 'check-circle', label: 'NDA safe' },
    ],
  },
  faq: {
    icon: 'message',
    label: 'Answers, clearly',
    stat: '24h',
    statLabel: 'response time',
    nodes: [
      { icon: 'clock', label: 'Timeline' },
      { icon: 'layers', label: 'Packages' },
      { icon: 'chart', label: 'Reporting' },
      { icon: 'shield', label: 'Privacy' },
    ],
  },
  contact: {
    icon: 'send',
    label: 'Start a conversation',
    stat: 'Free',
    statLabel: 'strategy call',
    nodes: [
      { icon: 'mail', label: 'Email' },
      { icon: 'phone', label: 'Call' },
      { icon: 'message', label: 'Chat' },
      { icon: 'rocket', label: 'Launch' },
    ],
  },
}

export const defaultHeroVisual = heroVisuals.services
