import { motion } from 'framer-motion'
import {
  BarChart3,
  Shield,
  Zap,
  Puzzle,
  Bot,
  HeadphonesIcon,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'
import type { Feature } from '@/types'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  Shield,
  Zap,
  Puzzle,
  Bot,
  HeadphonesIcon,
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const Icon = iconMap[feature.icon] ?? BarChart3

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <Card className="group h-full will-change-transform transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1">
        <CardHeader>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20 transition-colors group-hover:bg-indigo-500/20">
            <Icon className="h-5 w-5" />
          </div>
          <CardTitle className="text-base">{feature.title}</CardTitle>
          <CardDescription>{feature.description}</CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  )
}

export function Features() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.05 })

  return (
    <section id="features" className="bg-secondary/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="mx-auto mb-16 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary"
          >
            Everything you need
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-black tracking-tight text-foreground md:text-5xl"
          >
            Built for the way{' '}
            <span className="gradient-text">modern teams work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            From analytics to automation, every feature is designed to help your team move faster without cutting corners.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
