import { motion } from 'framer-motion'
import { useAnimatedCounter } from '@/hooks/use-animated-counter'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'
import type { Stat } from '@/types'

function StatItem({ stat }: { stat: Stat }) {
  const { ref, count } = useAnimatedCounter(stat.value)

  // Mirror the decimal precision of the target value so "4.9/5" never shows "4.90/5"
  const precision = (stat.value.toString().split('.')[1] ?? '').length
  const displayValue =
    precision > 0
      ? count.toFixed(precision)
      : Math.floor(count).toLocaleString()

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <span className="text-4xl font-black tracking-tight text-foreground md:text-5xl">
        {displayValue}
        <span className="gradient-text">{stat.suffix}</span>
      </span>
      <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
    </div>
  )
}

export function Stats() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, hsl(239 84% 67% / 0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 border-y border-border/30" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center text-sm font-semibold uppercase tracking-widest text-primary"
        >
          By the numbers
        </motion.h2>

        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <StatItem stat={stat} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
