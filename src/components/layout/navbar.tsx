import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useScrollPosition } from '@/hooks/use-scroll-position'
import { useThemeContext } from '@/components/layout/theme-provider'
import { siteConfig } from '@/data/site-config'
import { cn } from '@/lib/utils'

function NavLogo() {
  return (
    <a href="#" className="flex items-center gap-2" aria-label="Apex home">
      <span className="text-xl font-black tracking-tight gradient-text">{siteConfig.name}</span>
    </a>
  )
}

function NavLinks({ onClose }: { onClose?: () => void }) {
  return (
    <>
      {siteConfig.nav.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground group"
        >
          {item.label}
          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </>
  )
}

function ThemeToggle() {
  const { theme, toggle } = useThemeContext()
  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col gap-0 p-0 pt-16">
        <SheetHeader className="px-6 pb-4">
          <SheetTitle className="gradient-text">{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 border-t border-border/50 px-6 pt-6">
          <Button className="w-full" size="lg" asChild>
            <a href={siteConfig.hero.primaryCta.href} onClick={() => setOpen(false)}>
              {siteConfig.hero.primaryCta.label}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function Navbar() {
  const scrollY = useScrollPosition()
  const isScrolled = scrollY > 50

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 transition-all duration-300',
        'border-b',
        isScrolled
          ? 'border-border/50 bg-background/60 backdrop-blur-xl shadow-sm'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLogo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button size="sm" className="hidden md:inline-flex" asChild>
            <a href={siteConfig.hero.primaryCta.href}>Get Started</a>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
