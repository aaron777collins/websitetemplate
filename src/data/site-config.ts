import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  name: 'NovaBiz',
  description:
    'Build the future with the platform trusted by thousands of teams worldwide.',
  nav: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    badge: 'Introducing NovaBiz 2.0',
    title: 'Build the future,',
    highlight: 'ship faster.',
    subtitle:
      'NovaBiz gives your team the infrastructure, analytics, and automation to move from idea to production in record time — without sacrificing quality or security.',
    primaryCta: { label: 'Start for free', href: '#pricing' },
    secondaryCta: { label: 'View demo', href: '#features' },
  },
  logos: [
    {
      name: 'Acme',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><rect x="4" y="10" width="20" height="20" rx="4" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">ACME</text></svg>',
    },
    {
      name: 'Globex',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><circle cx="14" cy="20" r="10" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">GLOBEX</text></svg>',
    },
    {
      name: 'Initech',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><polygon points="14,10 24,30 4,30" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">INITECH</text></svg>',
    },
    {
      name: 'Umbrella',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><polygon points="14,10 24,17 20,30 8,30 4,17" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">UMBRELLA</text></svg>',
    },
    {
      name: 'Wayne',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><polygon points="14,10 26,15 26,25 14,30 2,25 2,15" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">WAYNE</text></svg>',
    },
    {
      name: 'Stark',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="currentColor"><polygon points="14,10 18,14 22,14 24,20 22,26 18,26 14,30 10,26 6,26 4,20 6,14 10,14" opacity="0.6"/><text x="32" y="27" font-size="16" font-weight="700" font-family="system-ui, sans-serif" letter-spacing="2">STARK</text></svg>',
    },
  ],
  features: [
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Real-time dashboards and custom reports that surface the insights your team actually needs. Drill down from high-level KPIs to individual events in seconds.',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'SOC 2 Type II certified with end-to-end encryption, SSO, RBAC, and audit logs. Your data stays yours — always private, always protected.',
    },
    {
      icon: 'Zap',
      title: 'Blazing Performance',
      description:
        'Global CDN with 99.99% uptime SLA. Pages load in under 100ms anywhere in the world. Auto-scaling handles traffic spikes with zero configuration.',
    },
    {
      icon: 'Puzzle',
      title: 'Native Integrations',
      description:
        'Connect to 200+ tools your team already uses — Slack, GitHub, Jira, Salesforce, Stripe, and more. REST API and webhooks for anything custom.',
    },
    {
      icon: 'Bot',
      title: 'Smart Automation',
      description:
        'Build powerful workflows without code. Trigger actions based on events, schedules, or conditions. Automate repetitive tasks so your team focuses on what matters.',
    },
    {
      icon: 'HeadphonesIcon',
      title: 'World-Class Support',
      description:
        'Dedicated success managers for enterprise customers. 24/7 live chat with median first response under 2 minutes. Extensive docs, video tutorials, and community forum.',
    },
  ],
  stats: [
    { value: 12000, suffix: '+', label: 'Teams worldwide' },
    { value: 99.99, suffix: '%', label: 'Uptime SLA' },
    { value: 200, suffix: '+', label: 'Integrations' },
    { value: 4.9, suffix: '/5', label: 'Average rating' },
  ],
  testimonials: [
    {
      quote:
        "NovaBiz cut our deployment pipeline from 45 minutes to under 4. The analytics alone paid for itself in the first month — we identified a checkout bug costing us $30k/month that we'd completely missed.",
      author: 'Sarah Chen',
      role: 'VP of Engineering',
      company: 'Streamline Inc.',
      avatar: 'SC',
    },
    {
      quote:
        "I've evaluated every platform in this space. NovaBiz is the only one where the security team didn't push back. SOC 2, RBAC, audit logs — everything we needed was already there, not bolted on.",
      author: 'Marcus Thompson',
      role: 'CTO',
      company: 'Fortress Financial',
      avatar: 'MT',
    },
    {
      quote:
        'We onboarded 50 new team members last quarter and not a single support ticket about NovaBiz. The UX is so intuitive that people just get it. That is rare and genuinely valuable.',
      author: 'Priya Nair',
      role: 'Head of Product',
      company: 'Orbit Labs',
      avatar: 'PN',
    },
  ],
  pricing: {
    title: 'Simple, transparent pricing',
    subtitle:
      'No hidden fees, no surprise bills. Start free and scale as you grow. All plans include a 14-day free trial.',
    tiers: [
      {
        name: 'Starter',
        price: '$29',
        period: '/month',
        description: 'Perfect for small teams and early-stage startups.',
        features: [
          'Up to 5 team members',
          '10,000 monthly events',
          'Basic analytics dashboard',
          '5 automation workflows',
          'Email support',
          '99.9% uptime SLA',
        ],
        highlighted: false,
        cta: 'Start free trial',
      },
      {
        name: 'Professional',
        price: '$79',
        period: '/month',
        description: 'For growing teams that need power and flexibility.',
        features: [
          'Up to 25 team members',
          '250,000 monthly events',
          'Advanced analytics + custom reports',
          'Unlimited automation workflows',
          'Priority live chat support',
          '99.99% uptime SLA',
          'API access + webhooks',
          'SSO / SAML integration',
        ],
        highlighted: true,
        cta: 'Start free trial',
      },
      {
        name: 'Enterprise',
        price: '$199',
        period: '/month',
        description: 'For large organizations with mission-critical needs.',
        features: [
          'Unlimited team members',
          'Unlimited events',
          'Custom analytics + white-label',
          'Unlimited automations + custom triggers',
          'Dedicated success manager',
          '99.999% uptime SLA',
          'Full API + GraphQL access',
          'RBAC + audit logs',
          'On-premise deployment option',
        ],
        highlighted: false,
        cta: 'Contact sales',
      },
    ],
  },
  faq: [
    {
      question: 'Can I change my plan at any time?',
      answer:
        'Absolutely. You can upgrade or downgrade your plan at any time from the billing settings. Upgrades take effect immediately and are prorated. Downgrades take effect at the start of your next billing cycle.',
    },
    {
      question: 'Is there a free trial available?',
      answer:
        'Yes — every paid plan comes with a 14-day free trial, no credit card required. You get full access to all features on your chosen tier so you can evaluate NovaBiz with real workloads.',
    },
    {
      question: 'How does the "events" limit work?',
      answer:
        'An event is any tracked action in your application — page views, button clicks, API calls, custom events you define. Events are counted per calendar month and reset on the 1st. If you exceed your limit, we notify you before applying overage charges.',
    },
    {
      question: 'What security certifications does NovaBiz hold?',
      answer:
        'NovaBiz is SOC 2 Type II certified and GDPR compliant. We undergo annual penetration testing by a third-party firm. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Our security report is available on request.',
    },
    {
      question: 'Do you offer discounts for annual billing?',
      answer:
        'Yes — paying annually saves you 20% compared to monthly billing. For teams of 100+ or non-profits, reach out to sales for custom pricing.',
    },
    {
      question: 'What happens if I cancel my subscription?',
      answer:
        'You keep access until the end of your current billing period. After that, your account moves to a read-only free tier — your data is retained for 90 days so you can export it. We never delete your data without warning.',
    },
  ],
  cta: {
    title: 'Ready to build the future?',
    subtitle:
      'Join over 12,000 teams using NovaBiz to ship faster, scale smarter, and delight their customers.',
    buttonLabel: 'Get started for free',
    buttonHref: '#pricing',
  },
  footer: {
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Changelog', href: '#' },
          { label: 'Roadmap', href: '#' },
          { label: 'Status', href: '#' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '#' },
          { label: 'Blog', href: '#' },
          { label: 'Careers', href: '#' },
          { label: 'Press', href: '#' },
          { label: 'Contact', href: '#' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Documentation', href: '#' },
          { label: 'API Reference', href: '#' },
          { label: 'Tutorials', href: '#' },
          { label: 'Community', href: '#' },
          { label: 'Integrations', href: '#' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '#' },
          { label: 'Terms of Service', href: '#' },
          { label: 'Cookie Policy', href: '#' },
          { label: 'Security', href: '#' },
          { label: 'GDPR', href: '#' },
        ],
      },
    ],
    social: [
      { icon: 'Twitter', href: '#', label: 'Twitter' },
      { icon: 'Github', href: '#', label: 'GitHub' },
      { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
      { icon: 'Youtube', href: '#', label: 'YouTube' },
    ],
    copyright: `© ${new Date().getFullYear()} NovaBiz Technologies, Inc. All rights reserved.`,
    newsletter: {
      title: 'Stay in the loop',
      subtitle: 'Get product updates, tips, and insights delivered to your inbox.',
      placeholder: 'Enter your email',
      buttonLabel: 'Subscribe',
    },
  },
}
