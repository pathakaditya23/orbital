import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('orbital-theme') as 'dark' | 'light' | null
    const initialTheme = savedTheme ?? 'dark'
    setTheme(initialTheme)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.add('theme-light')
    } else {
      root.classList.remove('theme-light')
    }
    window.localStorage.setItem('orbital-theme', theme)
  }, [theme])

  return (
    <button
      type="button"
      className="theme-toggle inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition motion-reduce:transition-none"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )
}
