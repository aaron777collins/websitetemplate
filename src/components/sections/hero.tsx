import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/data/site-config'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
})

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Indigo orb */}
      <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-[120px]" />
      {/* Violet orb */}
      <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-violet-500/15 blur-[100px]" />
      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 h-[200px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[80px]" />
    </div>
  )
}

export function Hero() {
  const { hero } = siteConfig

  return (
    <section className="relative overflow-hidden pb-16 pt-32">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div {...fadeUp(0)} className="mb-8 flex justify-center">
          <Badge variant="default" className="gap-1.5 px-4 py-1.5 text-xs">
            <Sparkles className="h-3 w-3" />
            {hero.badge}
          </Badge>
        </motion.div>

        {/* Headline — leading-none for tighter premium display text */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl font-black leading-none tracking-tight text-foreground md:text-7xl"
        >
          {hero.title}{' '}
          <span className="gradient-text">{hero.highlight}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.2)}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          {hero.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <a href={hero.primaryCta.href} className="gap-2">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={hero.secondaryCta.href} className="gap-2">
              <Play className="h-4 w-4 fill-current" />
              {hero.secondaryCta.label}
            </a>
          </Button>
        </motion.div>

        {/* Social proof hint */}
        <motion.p {...fadeUp(0.4)} className="mt-8 text-sm text-muted-foreground">
          No credit card required &middot; 14-day free trial &middot; Cancel anytime
        </motion.p>
      </div>

      {/* Dashboard Mockup — transforms hero from text-only to product page */}
      <motion.div
        className="relative mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        {/* Browser chrome */}
        <div className="rounded-xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 overflow-hidden">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex-1 text-center">
              <div className="mx-auto w-48 rounded-md bg-secondary/50 px-3 py-1 text-xs text-muted-foreground">
                app.apex.com/dashboard
              </div>
            </div>
          </div>
          {/* Dashboard content */}
          <div className="grid grid-cols-12 gap-4 p-6">
            {/* Sidebar */}
            <div className="col-span-3 space-y-3 hidden md:block">
              <div className="h-8 w-full rounded-md bg-primary/20" />
              <div className="h-6 w-3/4 rounded-md bg-secondary/40" />
              <div className="h-6 w-5/6 rounded-md bg-secondary/40" />
              <div className="h-6 w-2/3 rounded-md bg-secondary/40" />
              <div className="h-6 w-3/4 rounded-md bg-secondary/40" />
              <div className="mt-6 h-6 w-5/6 rounded-md bg-secondary/40" />
              <div className="h-6 w-2/3 rounded-md bg-secondary/40" />
            </div>
            {/* Main content */}
            <div className="col-span-12 md:col-span-9 space-y-4">
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-border/30 bg-secondary/20 p-4">
                  <div className="h-3 w-16 rounded bg-muted-foreground/20 mb-2" />
                  <div className="h-7 w-20 rounded bg-primary/40" />
                </div>
                <div className="rounded-lg border border-border/30 bg-secondary/20 p-4">
                  <div className="h-3 w-16 rounded bg-muted-foreground/20 mb-2" />
                  <div className="h-7 w-24 rounded bg-emerald-500/40" />
                </div>
                <div className="rounded-lg border border-border/30 bg-secondary/20 p-4">
                  <div className="h-3 w-16 rounded bg-muted-foreground/20 mb-2" />
                  <div className="h-7 w-20 rounded bg-violet-500/40" />
                </div>
              </div>
              {/* Chart placeholder */}
              <div className="rounded-lg border border-border/30 bg-secondary/20 p-4">
                <div className="h-3 w-24 rounded bg-muted-foreground/20 mb-4" />
                <div className="flex items-end gap-2 h-32">
                  <div className="flex-1 rounded-t bg-primary/20 h-[40%]" />
                  <div className="flex-1 rounded-t bg-primary/30 h-[65%]" />
                  <div className="flex-1 rounded-t bg-primary/40 h-[45%]" />
                  <div className="flex-1 rounded-t bg-primary/50 h-[80%]" />
                  <div className="flex-1 rounded-t bg-primary/60 h-[60%]" />
                  <div className="flex-1 rounded-t bg-primary/50 h-[90%]" />
                  <div className="flex-1 rounded-t bg-primary/40 h-[70%]" />
                  <div className="flex-1 rounded-t bg-primary/60 h-[85%]" />
                  <div className="flex-1 rounded-t bg-primary/70 h-[95%]" />
                  <div className="flex-1 rounded-t bg-primary/50 h-[75%]" />
                  <div className="flex-1 rounded-t bg-primary/40 h-[55%]" />
                  <div className="flex-1 rounded-t bg-primary/60 h-[100%]" />
                </div>
              </div>
              {/* Table rows */}
              <div className="rounded-lg border border-border/30 bg-secondary/20 p-4 space-y-3">
                <div className="h-3 w-32 rounded bg-muted-foreground/20 mb-3" />
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-secondary/60" />
                    <div className="h-3 flex-1 rounded bg-secondary/40" />
                    <div className="h-3 w-16 rounded bg-secondary/40" />
                    <div className="h-6 w-16 rounded-full bg-primary/30" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Glow effect behind mockup */}
        <div className="absolute -inset-4 -z-10 bg-gradient-to-b from-indigo-500/20 via-transparent to-transparent rounded-3xl blur-3xl" />
      </motion.div>
    </section>
  )
}
