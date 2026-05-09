import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'
import type { Testimonial } from '@/types'

// Each avatar gets a distinct hue so the testimonial grid has visual variety
const avatarColors = [
  'bg-indigo-500/20 text-indigo-300',
  'bg-violet-500/20 text-violet-300',
  'bg-emerald-500/20 text-emerald-300',
]

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-indigo-500/5">
        <CardContent className="flex h-full flex-col p-6">
          <Quote className="mb-4 h-6 w-6 shrink-0 text-indigo-400/60" />
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground italic">
            &ldquo;{t.quote}&rdquo;
          </p>
          <Separator className="my-5" />
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className={avatarColors[index % avatarColors.length]}>
                {t.avatar}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">{t.author}</p>
              <p className="text-xs text-muted-foreground">
                {t.role}, {t.company}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function Testimonials() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.05 })

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="mx-auto mb-16 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary"
          >
            Customer stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-black tracking-tight text-foreground md:text-5xl"
          >
            Loved by teams{' '}
            <span className="gradient-text">worldwide</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Don&apos;t take our word for it. Here&apos;s what real teams say about NovaBiz.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.testimonials.map((t, i) => (
            <TestimonialCard key={t.author} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
