import React, { useState } from 'react'
import { Twitter, Github, Linkedin, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { siteConfig } from '@/data/site-config'

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Twitter,
  Github,
  Linkedin,
  Youtube,
}

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const { newsletter } = siteConfig.footer

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail('')
  }

  return (
    <div className="max-w-sm">
      <p className="mb-1 text-sm font-semibold text-foreground">{newsletter.title}</p>
      <p className="mb-3 text-sm text-muted-foreground">{newsletter.subtitle}</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          placeholder={newsletter.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-label="Email address"
          className="flex-1"
        />
        <Button type="submit" size="sm" variant="default">
          {newsletter.buttonLabel}
        </Button>
      </form>
    </div>
  )
}

function FooterColumns() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
      {siteConfig.footer.columns.map((column) => (
        <div key={column.title}>
          <h3 className="mb-4 text-sm font-semibold text-foreground">{column.title}</h3>
          <ul className="space-y-3">
            {column.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function SocialLinks() {
  return (
    <div className="flex gap-3">
      {siteConfig.footer.social.map((item) => {
        const Icon = socialIconMap[item.icon]
        if (!Icon) return null
        return (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Icon className="h-4 w-4" />
          </a>
        )
      })}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top: Logo + Newsletter */}
        <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="text-xl font-black tracking-tight gradient-text">
              {siteConfig.name}
            </span>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>
          <NewsletterForm />
        </div>

        <Separator />

        {/* Middle: Link columns */}
        <div className="py-12">
          <FooterColumns />
        </div>

        <Separator />

        {/* Bottom: Copyright + Social */}
        <div className="flex flex-col items-center gap-4 py-6 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">{siteConfig.footer.copyright}</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  )
}
