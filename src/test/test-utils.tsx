import { render, type RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { MotionConfig } from 'framer-motion'
import type { ReactElement } from 'react'

function AllProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="always">
      <ThemeProvider>{children}</ThemeProvider>
    </MotionConfig>
  )
}

function customRender(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, { wrapper: AllProviders, ...options })
}

export * from '@testing-library/react'
export { customRender as render }
