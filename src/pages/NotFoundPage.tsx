import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home } from 'lucide-react'
import { usePageTitle } from '../lib/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div
        className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-line bg-surface/70"
        aria-hidden="true"
      >
        <span
          className="absolute inset-0 rounded-3xl blur-2xl"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--accent) 30%, transparent), transparent 70%)',
          }}
        />
        <Compass className="relative h-9 w-9 text-accent" />
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        404 — off the map
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-fg sm:text-4xl">
        This milestone does not exist
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you were looking for has moved, been renamed, or never made it
        onto the roadmap. Head back to the journey and pick up where you left
        off.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link
          to="/#roadmap"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-fg transition hover:border-accent/40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Explore the roadmap
        </Link>
      </div>
    </div>
  )
}
