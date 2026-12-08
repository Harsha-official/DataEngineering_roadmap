import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  BookMarked,
  Bookmark,
  BookOpen,
  ExternalLink,
  Layers,
  Search,
  X,
} from 'lucide-react'
import type { ResourceHubItem } from '../types'
import {
  resourceCategories,
  resources,
} from '../data/resources'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import { BookmarkButton } from '../components/ui/BookmarkButton'
import { resourceKindConfig } from '../components/ui/resourceKind'

export function ResourcesPage() {
  usePageTitle('Resource Library')
  const { bookmarks } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState<string>('All')
  const [savedOnly, setSavedOnly] = useState(false)

  const query = searchParams.get('q') ?? ''

  const hubSaved = resources.filter((resource) =>
    bookmarks.has(resource.href),
  ).length

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const resource of resources) {
      counts.set(resource.category, (counts.get(resource.category) ?? 0) + 1)
    }
    return counts
  }, [])

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return resources.filter((resource) => {
      if (category !== 'All' && resource.category !== category) return false
      if (savedOnly && !bookmarks.has(resource.href)) return false
      if (terms.length === 0) return true
      const haystack = [
        resource.title,
        resource.description,
        resource.tags.join(' '),
        resource.provider,
        resource.category,
      ]
        .join(' ')
        .toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [query, category, savedOnly, bookmarks])

  function updateQuery(value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchParams({}, { replace: true })
    setCategory('All')
    setSavedOnly(false)
  }

  const hasFilters = query.trim() !== '' || category !== 'All' || savedOnly

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
          Resource library
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
          Every resource you need, in one place
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Official documentation, free courses, hands-on labs and reference
          repositories for every milestone. Bookmark anything useful — your
          saved list is stored locally and follows you around the site.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <BookOpen className="h-4 w-4 text-sky-500 dark:text-sky-300" aria-hidden="true" />
          <p className="mt-2 font-display text-xl font-bold text-fg">
            {resources.length}
          </p>
          <p className="text-xs text-muted">Curated resources</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <Layers className="h-4 w-4 text-violet-500 dark:text-violet-300" aria-hidden="true" />
          <p className="mt-2 font-display text-xl font-bold text-fg">
            {resourceCategories.length}
          </p>
          <p className="text-xs text-muted">Resource categories</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <Bookmark className="h-4 w-4 text-amber-500 dark:text-amber-300" aria-hidden="true" />
          <p className="mt-2 font-display text-xl font-bold text-fg">
            {hubSaved}
          </p>
          <p className="text-xs text-muted">Bookmarked here</p>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-line bg-surface/50 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search by title, tool, tag or provider…"
            aria-label="Search resources"
            className="w-full rounded-xl border border-line bg-bg-soft/60 py-2.5 pl-9 pr-9 text-sm text-fg placeholder:text-muted focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          {query ? (
            <button
              type="button"
              onClick={() => updateQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted transition hover:bg-surface-2 hover:text-fg"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setSavedOnly((current) => !current)}
          aria-pressed={savedOnly}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
            savedOnly
              ? 'border-amber-400/40 bg-amber-400/10 text-amber-600 dark:text-amber-300'
              : 'border-line bg-bg-soft/60 text-muted hover:border-amber-400/40 hover:text-amber-600 dark:hover:text-amber-300'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          Saved only
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${
              savedOnly ? 'bg-amber-400/20' : 'bg-bg-soft'
            }`}
          >
            {hubSaved}
          </span>
        </button>
      </div>

      <div
        role="group"
        aria-label="Filter resources by category"
        className="mt-4 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setCategory('All')}
          aria-pressed={category === 'All'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            category === 'All'
              ? 'border-transparent bg-fg text-bg'
              : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-fg'
          }`}
        >
          All resources
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${
              category === 'All' ? 'bg-bg/20 text-bg' : 'bg-bg-soft text-muted'
            }`}
          >
            {resources.length}
          </span>
        </button>
        {resourceCategories.map((item) => {
          const active = category === item.name
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setCategory(item.name)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-transparent bg-fg text-bg'
                  : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-fg'
              }`}
            >
              {item.name}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-bg/20 text-bg' : 'bg-bg-soft text-muted'
                }`}
              >
                {categoryCounts.get(item.name) ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted">
          Showing{' '}
          <span className="font-semibold text-fg">{filtered.length}</span> of{' '}
          {resources.length} resources
          {category !== 'All' ? ` in ${category}` : ''}
          {savedOnly ? ' · saved only' : ''}
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface/40 p-10 text-center">
          <Bookmark
            className="mx-auto h-6 w-6 text-muted"
            aria-hidden="true"
          />
          <h2 className="mt-3 font-display text-lg font-semibold text-fg">
            No resources match those filters
          </h2>
          <p className="mt-1 text-sm text-muted">
            Try a broader search term, a different category, or clear the
            filters to see everything again.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-fg px-4 py-2 text-xs font-semibold text-bg transition hover:opacity-90"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((resource) => (
            <ResourceCard key={resource.href} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}

function ResourceCard({ resource }: { resource: ResourceHubItem }) {
  const config = resourceKindConfig[resource.kind]
  const Icon = config.icon

  return (
    <article
      id={`resource-${resource.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      className="group flex scroll-mt-24 flex-col rounded-2xl border border-line bg-surface/60 p-4 transition hover:border-accent/40"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-soft/60 px-2 py-1 text-[11px] font-semibold">
          <Icon className={`h-3.5 w-3.5 ${config.className}`} aria-hidden="true" />
          <span className={config.className}>{config.label}</span>
        </span>
        <span className="flex items-center gap-1.5">
          {resource.free ? (
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              Free
            </span>
          ) : null}
          <BookmarkButton href={resource.href} title={resource.title} />
        </span>
      </div>

      <a
        href={resource.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-start gap-1.5 text-sm font-semibold text-fg transition group-hover:text-accent"
      >
        <span className="min-w-0 flex-1">{resource.title}</span>
        <ExternalLink
          className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60"
          aria-hidden="true"
        />
      </a>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">
        {resource.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-bg-soft/60 px-1.5 py-0.5 text-[10px] font-medium text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-[11px] text-muted">
        <span className="truncate">{resource.provider}</span>
        <span className="shrink-0">{resource.category}</span>
      </div>
    </article>
  )
}
