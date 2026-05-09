import { lazy, Suspense } from 'react'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { Layout } from '@/components/layout/layout'
import { Hero } from '@/components/sections/hero'

const LogoStrip = lazy(() => import('@/components/sections/logo-strip').then(m => ({ default: m.LogoStrip })))
const Features = lazy(() => import('@/components/sections/features').then(m => ({ default: m.Features })))
const Stats = lazy(() => import('@/components/sections/stats').then(m => ({ default: m.Stats })))
const Testimonials = lazy(() => import('@/components/sections/testimonials').then(m => ({ default: m.Testimonials })))
const Pricing = lazy(() => import('@/components/sections/pricing').then(m => ({ default: m.Pricing })))
const FAQ = lazy(() => import('@/components/sections/faq').then(m => ({ default: m.FAQ })))
const CTABanner = lazy(() => import('@/components/sections/cta-banner').then(m => ({ default: m.CTABanner })))

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Hero />
        <Suspense fallback={null}>
          <LogoStrip />
          <Features />
          <Stats />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTABanner />
        </Suspense>
      </Layout>
    </ThemeProvider>
  )
}
