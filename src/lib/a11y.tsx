import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type TextSize = 'default' | 'large'
export type Theme = 'light' | 'dark'

const TEXT_SIZES = ['default', 'large'] as const
const THEMES = ['light', 'dark'] as const

type A11yContextValue = {
  textSize: TextSize
  setTextSize: (v: TextSize) => void
  theme: Theme
  setTheme: (v: Theme) => void
}

const A11yContext = createContext<A11yContextValue | null>(null)

const TEXT_KEY = 'meeseva-text-size'
const THEME_KEY = 'meeseva-theme'

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key) as T | null
    return v && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

/**
 * Site-wide accessibility preferences (text size + light/dark theme).
 * Both are mirrored onto <html> as data attributes so the themes in index.css
 * can restyle every page from one place.
 */
export function AccessibilityProvider({ children }: { children: ReactNode }) {
  // read saved preferences up front so the page never flashes the wrong theme
  const [textSize, setTextSizeState] = useState<TextSize>(() => readStored(TEXT_KEY, TEXT_SIZES, 'default'))
  const [theme, setThemeState] = useState<Theme>(() => readStored(THEME_KEY, THEMES, 'light'))

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize
  }, [textSize])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const setTextSize = (v: TextSize) => {
    setTextSizeState(v)
    store(TEXT_KEY, v)
  }

  const setTheme = (v: Theme) => {
    setThemeState(v)
    store(THEME_KEY, v)
  }

  return <A11yContext.Provider value={{ textSize, setTextSize, theme, setTheme }}>{children}</A11yContext.Provider>
}

export function useA11y() {
  const ctx = useContext(A11yContext)
  if (!ctx) throw new Error('useA11y must be used within AccessibilityProvider')
  return ctx
}
