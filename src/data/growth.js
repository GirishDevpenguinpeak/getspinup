/** Content for the homepage growth sections — copy matches the supplied brief word-for-word. */

export const growthDashboard = {
  title: 'Growth Dashboard',
  status: 'Live',
  metrics: [
    { icon: 'trending-up', label: 'Revenue', value: '€12,450', tone: 'accent' },
    { icon: 'users', label: 'Leads', value: '148', tone: 'gold' },
    { icon: 'mail', label: 'Campaigns', value: '6 Active', tone: 'red' },
  ],
  months: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  /* Illustrative trend lines, 0–100: uneven ups and downs with an overall rise. */
  modules: [
    {
      icon: 'smartphone', label: 'Mobile App', tone: 'accent',
      points: [14, 34, 20, 46, 28, 53, 37, 29, 64, 42, 70, 48, 62, 84, 57, 88, 72, 98],
    },
    {
      icon: 'globe', label: 'Web Platform', tone: 'gold',
      points: [26, 11, 40, 28, 16, 49, 62, 38, 51, 74, 52, 45, 80, 60, 75, 94, 74, 99],
    },
    {
      icon: 'megaphone', label: 'Marketing Module', tone: 'red',
      points: [10, 38, 23, 12, 47, 31, 64, 44, 28, 59, 79, 56, 47, 85, 63, 95, 78, 97],
    },
  ],
}

export const growthHowItWorks = [
  {
    number: '01',
    icon: 'spiral',
    title: 'Launch',
    text: 'We Spin Up a tailored launch technology module for your business - integrating website, CRM, Email, Social and Analytics - any technology service - that suits efficient and effective customer acquisition - based on our initial investigation.',
    logos: ['WordPress', 'HubSpot', 'Mailchimp', 'Hootsuite', 'Tawk.to'],
  },
  {
    number: '02',
    icon: 'trending-up',
    title: 'Test & Optimize',
    text: 'We run campaigns, track results, and use real customer data to refine your messaging and optimize what converts.',
    logos: ['Google Analytics', 'Zapier', 'ActiveCampaign', 'Semrush'],
  },
  {
    number: '03',
    icon: 'rocket',
    title: 'Informed Scale',
    text: 'We double down on what works — scaling campaigns, automating workflows, and expanding channels to drive repeatable revenue.',
    logos: ['Google Ads', 'Meta', 'Stripe', 'Salesforce'],
  },
]

export const launchPackages = [
  {
    id: 'spinup-os',
    badge: 'Starter',
    name: 'SpinUp OS',
    sub: 'Business OS Setup',
    price: '€ – €€',
    features: [
      'Website / Shopify setup',
      'CRM (lead tracking)',
      'Social media publishing system',
      'Email setup (welcome + blog automation)',
      'Live chat + WhatsApp integration',
      'SpinUp Realtime Business Operations Dashboard',
    ],
    note: '👉 A fully connected growth engine — live in 2–3 weeks.',
    cta: 'Get Started',
    featured: false,
  },
  {
    id: 'optimize-os',
    badge: 'Most Popular',
    name: 'Optimize OS',
    sub: 'Optimize & Generate Revenue',
    price: '€€ – €€€',
    features: [
      'Everything in SpinUp OS',
      'Website / Shopify setup',
      'CRM (lead tracking)',
      'Social media publishing system',
      '2x Custom email funnels',
      '2x Launch campaign templates',
      '2x Social platform campaign funnels',
      '2x Basic automation flows',
      'Custom campaign tracking & analytics',
    ],
    note: '👉 Start generating leads and revenue with data-driven campaigns.',
    cta: 'Start Growing',
    featured: true,
  },
  {
    id: 'growth-business-os',
    badge: 'Scale',
    name: 'Growth Business OS',
    sub: 'Scale & Automate',
    price: '€€€ – €€€€',
    features: [
      'Everything in Optimize OS',
      'Website / Shopify setup',
      'CRM (lead tracking)',
      'Social media publishing system',
      '2x Advanced automation workflows',
      '2x Custom CRM pipelines',
      '2x Multi-channel campaigns',
      '2x Advanced analytics dashboards',
      '2x Conversion system optimization',
    ],
    note: '👉 A complete revenue engine with automation and insights.',
    cta: 'Scale My Business',
    featured: false,
  },
]

export const growthAddons = [
  {
    icon: 'handshake',
    title: 'Entrepreneur Ready Accelerator Partnership',
    text: 'SpinUp is the official technical delivery partner of the Entrepreneur Ready Business Accelerator. We build the systems, tools, and digital infrastructure developed during your coaching sessions — turning your strategy into a fully operational business system. Your coach defines the roadmap; we deliver the technology.',
    highlight: {
      phrase: 'Entrepreneur Ready Business Accelerator.',
      href: 'https://getspinup.biz/',
    },
    price: '',
    wide: true,
  },
  {
    icon: 'palette',
    title: 'Custom Shopify Design',
    text: 'Stand out with a premium storefront tailored to your brand. Increase customer trust and boost conversion rates with a professional, mobile-first shopping experience.',
    price: '€ – €€€',
  },
  {
    icon: 'layers',
    title: 'Funnel Builds',
    text: 'Landing pages and email sequences designed to capture leads and convert them into paying customers — with clear calls to action at every step.',
    price: '€ – €€',
  },
  {
    icon: 'target',
    title: 'Paid Ads Setup',
    text: 'Launch targeted Meta and Instagram ad campaigns that reach your ideal audience. We handle the creative, targeting, and tracking so you see real ROI from day one.',
    price: '€ – €€',
  },
  {
    icon: 'settings2',
    title: 'Advanced CRM Customization',
    text: 'Tailor your CRM pipelines to match your exact sales process. Automate follow-ups, segment contacts, and never let a lead slip through the cracks.',
    price: '€ – €€',
  },
  {
    icon: 'plug',
    title: 'API Integrations',
    text: 'Connect your tools seamlessly — accounting software, payment gateways, inventory systems, and more. Eliminate manual data entry and reduce errors across your stack.',
    price: '€€',
  },
  {
    icon: 'chart-column',
    title: 'Advanced Dashboards',
    text: 'Custom integrated spreadsheets and real-time dashboards that give you instant visibility into revenue, marketing performance, and operational KPIs.',
    price: '€ – €€',
  },
]

export const growthRetainers = [
  {
    tone: 'accent',
    label: 'Maintain',
    name: 'Steady State',
    price: '€ – €€ /mo',
    text: 'Keep your engine running — consistent social posting, email campaigns, CRM updates, and monthly performance reports.',
    note: '👉 Best for: Maintaining consistency',
  },
  {
    tone: 'gold',
    label: 'Generate',
    name: 'Growth Engine',
    price: '€€ – €€€ /mo',
    text: 'Actively grow — campaign management, content creation, email sequences, automation, and performance tracking.',
    note: '👉 Best for: Active growth',
  },
  {
    tone: 'red',
    label: 'Scale',
    name: 'Revenue OS',
    price: '€€€ /mo',
    text: 'Full-scale revenue operations — strategy, advanced automation, multi-channel campaigns, conversion optimization, and deep analytics.',
    note: '👉 Best for: Scaling businesses',
  },
]

/** Replace with approved, named client quotes before publishing. */
export const testimonials = [
  {
    quote: 'They did not just bring us traffic — they brought us the right people. Our bookings and repeat visits both moved within a quarter.',
    name: 'Restaurant owner',
    role: 'Halal Lebanese dining',
    company: 'Little Lebanon',
    initials: 'LL',
    tone: 'red',
    rating: 5,
  },
  {
    quote: 'The first team that explained what they were doing in plain English. We could see every experiment and decide what to scale together.',
    name: 'Founder',
    role: 'Independent pizzeria',
    company: 'Matteo’s Gourmet Pizza',
    initials: 'MP',
    tone: 'gold',
    rating: 5,
  },
  {
    quote: 'Our website finally works as hard as our kitchen. More visitors are taking the next step instead of leaving empty-handed.',
    name: 'Operations lead',
    role: 'Charcoal chicken group',
    company: 'Smoky Charcoal Chicken',
    initials: 'SC',
    tone: 'dark',
    rating: 4.8,
  },
  {
    quote: 'We went from barely showing up to being mentioned by Google’s AI answers. That shift changed how new customers find us.',
    name: 'Marketing lead',
    role: '25-year-old pizzeria',
    company: 'Greenwood Pizza',
    initials: 'GP',
    tone: 'red',
    rating: 4.9,
  },
]

export const threeEngines = {
  subtitle: 'Everything your business needs to build, attract customers, and grow.',
  intro: 'We integrate business infrastructure, performance marketing, and entrepreneurial expertise into one coordinated growth system.',
  engines: [
    {
      number: '01',
      icon: 'workflow',
      label: 'BUSINESS SYSTEMS',
      title: 'Build the Foundation.',
      text: 'Deploy the technology and operational infrastructure that keeps your business connected, efficient, and ready to scale.',
      tags: ['Technology', 'CRM', 'Automation', 'Websites', 'Integrations', 'Operations'],
    },
    {
      number: '02',
      icon: 'chart-column',
      label: 'GROWTH MINDSET & MARKETING',
      title: 'Drive Measurable Growth.',
      text: 'Launch targeted campaigns, acquire customers, improve conversions, and optimize performance using real data.',
      tags: ['Campaigns', 'Acquisition', 'Conversion', 'Analytics', 'Optimization'],
    },
    {
      number: '03',
      icon: 'rocket',
      label: 'ENTREPRENEURIAL EXPERTISE',
      title: "Accelerate What's Possible.",
      text: 'Bring business-building experience, strategic guidance, and accelerator partnerships to turn opportunities into sustainable growth.',
      tags: ['Business Development', 'Strategy', 'Mentorship', 'Accelerator Partnerships'],
    },
  ],
  closing: 'Not three separate services. One connected approach to building and growing your business.',
}
