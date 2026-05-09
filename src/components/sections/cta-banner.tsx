import { motion } from 'framer-motion'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'

export function CTABanner() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 })
  const { cta } = siteConfig

  return (
    <section id="cta" className="relative overflow-hidden py-24 md:py-32">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, hsl(239 84% 67% / 0.12) 0%, hsl(263 70% 58% / 0.08) 50%, hsl(239 84% 67% / 0.12) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Decorative orbs */}
      <div
        className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[80px]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 border-y border-indigo-500/10" aria-hidden="true" />

      <div
        ref={ref}
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-3xl font-black tracking-tight text-foreground md:text-5xl lg:text-6xl"
        >
          Ready to build{' '}
          <span className="gradient-text">the future?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          {cta.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Button size="lg" asChild className="gap-2">
            <a href={cta.buttonHref}>
              {cta.buttonLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="ghost" asChild className="gap-2">
            <a href="#contact">
              <MessageSquare className="h-4 w-4" />
              Talk to sales
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
