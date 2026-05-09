export interface NavItem {
  label: string
  href: string
}

export interface Feature {
  icon: string
  title: string
  description: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  avatar: string
}

export interface PricingTier {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  highlighted: boolean
  cta: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

export interface SocialLink {
  icon: string
  href: string
  label: string
}

export interface SiteConfig {
  name: string
  description: string
  nav: NavItem[]
  hero: {
    badge: string
    title: string
    highlight: string
    subtitle: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string }
  }
  logos: { name: string; svg: string }[]
  features: Feature[]
  stats: Stat[]
  testimonials: Testimonial[]
  pricing: {
    title: string
    subtitle: string
    tiers: PricingTier[]
  }
  faq: FAQItem[]
  cta: {
    title: string
    subtitle: string
    buttonLabel: string
    buttonHref: string
  }
  footer: {
    columns: FooterColumn[]
    social: SocialLink[]
    copyright: string
    newsletter: {
      title: string
      subtitle: string
      placeholder: string
      buttonLabel: string
    }
  }
}
