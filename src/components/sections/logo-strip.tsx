import { motion } from 'framer-motion'
import { useInView } from '@/hooks/use-in-view'
import { siteConfig } from '@/data/site-config'

function LogoItem({ name, svg, hidden }: { name: string; svg: string; hidden?: boolean }) {
  return (
    <div
      className="flex h-8 w-36 shrink-0 items-center justify-center opacity-40 grayscale transition-opacity hover:opacity-60"
      role="img"
      aria-label={hidden ? undefined : name}
      aria-hidden={hidden ? 'true' : undefined}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

export function LogoStrip() {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const logos = siteConfig.logos

  return (
    <section
      ref={ref}
      className="border-y border-border/30 bg-secondary/10 py-14"
      aria-label="Partner companies"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground"
        >
          Trusted by industry leaders
        </motion.p>

        {/* Marquee container — clipped to prevent overflow */}
        <div className="relative overflow-hidden">
          <div className="animate-marquee flex gap-16 whitespace-nowrap">
            {/* Primary set — announced to screen readers */}
            {logos.map((logo) => (
              <LogoItem key={`a-${logo.name}`} {...logo} />
            ))}
            {/* Duplicate set for seamless loop — hidden from screen readers */}
            {logos.map((logo) => (
              <LogoItem key={`b-${logo.name}`} {...logo} hidden />
            ))}
          </div>
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background/50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
