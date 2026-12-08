import type { Level } from '../../types'

const levelStyles: Record<Level, string> = {
  Beginner:
    'border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300',
  Intermediate:
    'border-amber-400/30 bg-amber-400/10 text-amber-700 dark:text-amber-300',
  Advanced:
    'border-rose-400/30 bg-rose-400/10 text-rose-700 dark:text-rose-300',
}

export function LevelBadge({
  level,
  className = '',
}: {
  level: Level
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${levelStyles[level]} ${className}`}
    >
      {level}
    </span>
  )
}

export { levelStyles }
