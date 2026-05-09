# Business Website Template — Master Plan

## Vision
A gorgeous, production-grade, reusable business website template. Versatile enough for any industry — SaaS, agency, consulting, product, portfolio. Premium feel with sleek interactions, haptic feedback, and polished micro-animations. Designed for rapid customization and extension.

## Tech Stack
- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui (Radix-based pre-built components)
- **Animations**: Framer Motion (spring physics, scroll-triggered, micro-interactions)
- **Icons**: Lucide React
- **Haptic Feedback**: Custom hook wrapping Vibration API + Framer Motion whileTap/whileHover
- **Testing**: Vitest + React Testing Library (unit/integration) + Playwright (e2e)
- **Deployment**: GitHub Actions → GitHub Pages (static build)
- **Linting**: ESLint + Prettier

## Color System (CSS Variables — easily rebrandable)
- **Primary**: Indigo (#6366F1) — professional, versatile
- **Accent**: Violet (#8B5CF6) — for gradients and highlights
- **Neutral**: Slate — sophisticated grays
- **Background**: Near-black (#0A0A0F) dark mode default, white (#FAFAFA) light mode
- **Success/Warning/Error**: Emerald/Amber/Rose
- All colors defined as CSS custom properties via shadcn/ui theming for instant rebranding

## Typography
- **Headings**: Inter (tight tracking, bold weights)
- **Body**: Inter (clean, highly legible)
- **Accent/Display**: Optional — can swap in any Google Font

## Design Principles
1. **Spacious** — generous whitespace, nothing cramped
2. **Subtle depth** — soft shadows, glassmorphism on navbar
3. **Motion with purpose** — scroll-reveal, hover states, spring animations
4. **Dark-first** — dark mode default, light mode toggle
5. **Responsive** — mobile-first, flawless at every breakpoint
6. **Accessible** — proper ARIA, keyboard nav, color contrast

## Page Sections (Single-Page Layout)
1. **Navbar** — sticky, glass backdrop-blur on scroll, logo + nav links + CTA, mobile sheet menu
2. **Hero** — bold gradient headline, subtitle, dual CTA buttons, abstract gradient orb background
3. **Logos/Partners** — trusted-by logo strip with subtle animation
4. **Features** — 6-card grid with icons, titles, descriptions, hover lift effect
5. **Stats** — animated counters (clients, projects, satisfaction, etc.)
6. **Testimonials** — carousel/grid with avatars, quotes, company info
7. **Pricing** — 3-tier cards with popular tier highlighted, feature lists
8. **FAQ** — accordion with smooth expand/collapse
9. **CTA Banner** — gradient background, bold text, action button
10. **Footer** — multi-column links, social icons, newsletter input, copyright

## Project Structure
```
src/
├── components/
│   ├── ui/              # shadcn/ui primitives (Button, Card, Badge, Sheet, etc.)
│   ├── layout/          # Navbar, Footer, Layout, ThemeProvider
│   └── sections/        # Hero, Features, Stats, Testimonials, Pricing, FAQ, CTA, LogoStrip
├── hooks/               # useScrollPosition, useInView, useHapticFeedback, useTheme
├── lib/                 # cn() utility, constants, theme config
├── data/                # Section content (easily editable JSON/TS objects)
├── types/               # TypeScript interfaces for all data structures
├── App.tsx
├── main.tsx
└── index.css            # Tailwind directives + CSS custom properties
```

## Key Architecture Decisions
- **Data-driven sections**: All section content lives in `src/data/` as typed objects. To customize the template, you edit data files — not component internals.
- **Composable components**: Each section is a self-contained component that accepts props. Can be reordered, removed, or duplicated by editing `App.tsx`.
- **Theme system**: shadcn/ui CSS variable theming. Change brand colors in one place.
- **Modular**: Each component file < 150 lines. Complex components decomposed into sub-components.
- **No hardcoded content**: Every string, color, and image is configurable.

## Testing Strategy
- **Unit tests**: Every component renders correctly with default and custom props
- **Integration tests**: Section interactions (mobile menu, theme toggle, accordion)
- **E2E tests**: Full page load, navigation, responsive behavior
- **Accessibility tests**: Automated a11y checks on all sections

## Deployment
- GitHub Actions workflow triggers on push to main
- Builds with Vite, deploys `/dist` to GitHub Pages
- Custom 404.html for SPA routing support
