export function ProgressBar({
  value,
  accent = 'var(--accent)',
  className = '',
  height = 6,
  label,
}: {
  value: number
  accent?: string
  className?: string
  height?: number
  label?: string
}) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-line/70 ${className}`}
      style={{ height }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{
          width: `${clamped}%`,
          background: `linear-gradient(90deg, ${accent}, ${accent} 60%, color-mix(in srgb, ${accent} 60%, white))`,
          boxShadow: `0 0 12px color-mix(in srgb, ${accent} 45%, transparent)`,
        }}
      />
    </div>
  )
}
