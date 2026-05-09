import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { Layout } from '@/components/layout/layout'
import { Hero } from '@/components/sections/hero'
import { LogoStrip } from '@/components/sections/logo-strip'
import { Features } from '@/components/sections/features'
import { Stats } from '@/components/sections/stats'
import { Testimonials } from '@/components/sections/testimonials'
import { Pricing } from '@/components/sections/pricing'
import { FAQ } from '@/components/sections/faq'
import { CTABanner } from '@/components/sections/cta-banner'

export default function App() {
  return (
    // Respect the OS prefers-reduced-motion setting across all Framer Motion animations
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Layout>
          <Hero />
          <LogoStrip />
          <Features />
          <Stats />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTABanner />
        </Layout>
      </ThemeProvider>
    </MotionConfig>
  )
}
