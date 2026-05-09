import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { Layout } from '@/components/layout/layout'
import { Hero } from '@/components/sections/hero'

// Below-fold sections are lazy-loaded so the initial JS bundle only needs to
// include Hero + shared layout code. Vite code-splits each dynamic import into
// its own chunk, which the browser can fetch after the Hero is painted.
const LogoStrip = lazy(() => import('@/components/sections/logo-strip').then(m => ({ default: m.LogoStrip })))
const Features = lazy(() => import('@/components/sections/features').then(m => ({ default: m.Features })))
const Stats = lazy(() => import('@/components/sections/stats').then(m => ({ default: m.Stats })))
const Testimonials = lazy(() => import('@/components/sections/testimonials').then(m => ({ default: m.Testimonials })))
const Pricing = lazy(() => import('@/components/sections/pricing').then(m => ({ default: m.Pricing })))
const FAQ = lazy(() => import('@/components/sections/faq').then(m => ({ default: m.FAQ })))
const CTABanner = lazy(() => import('@/components/sections/cta-banner').then(m => ({ default: m.CTABanner })))

export default function App() {
  return (
    // Respect the OS prefers-reduced-motion setting across all Framer Motion animations
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Layout>
          {/* Hero is above the fold — direct import so it is included in the
              initial chunk and renders without waiting for any dynamic fetch. */}
          <Hero />
          {/* null fallback keeps the page height stable while chunks load;
              scroll animations on each section fire when the section enters
              the viewport, which is after the bundle arrives anyway. */}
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
    </MotionConfig>
  )
}
