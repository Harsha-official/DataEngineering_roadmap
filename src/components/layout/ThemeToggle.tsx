import { Moon, Sun } from 'lucide-react'
import { useStore } from '../../lib/store'

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useStore()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface/60 text-muted transition hover:bg-surface-2 hover:text-fg ${className}`}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  )
}
