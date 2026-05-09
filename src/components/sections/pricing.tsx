import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'
import type { PricingTier } from '@/types'
import { cn } from '@/lib/utils'

function PricingCard({ tier, index }: { tier: PricingTier; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn('relative', tier.highlighted && 'z-10')}
    >
      {tier.highlighted && (
        <div className="pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-b from-indigo-500/20 to-violet-500/20" />
      )}
      <Card
        className={cn(
          'relative flex h-full flex-col overflow-visible transition-all duration-300',
          tier.highlighted
            ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/20 scale-105'
            : 'hover:border-primary/30 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1',
        )}
      >
        {tier.highlighted && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
            <Badge variant="default" className="bg-indigo-500 text-white border-indigo-500 shadow-lg shadow-indigo-500/30">
              Most Popular
            </Badge>
          </div>
        )}
        <CardHeader className="pb-0">
          <CardTitle className="text-lg">{tier.name}</CardTitle>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-4xl font-black text-foreground">{tier.price}</span>
            <span className="text-muted-foreground">{tier.period}</span>
          </div>
          <CardDescription className="mt-2">{tier.description}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col pt-6">
          <ul className="mb-8 flex-1 space-y-3">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            variant={tier.highlighted ? 'default' : 'outline'}
            size="lg"
            className="w-full"
            asChild
          >
            <a href="#cta">{tier.cta}</a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function Pricing() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.05 })
  const { pricing } = siteConfig

  return (
    <section id="pricing" className="bg-secondary/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="mx-auto mb-16 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-black tracking-tight text-foreground md:text-5xl"
          >
            {pricing.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            {pricing.subtitle}
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3 overflow-visible">
          {pricing.tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
