import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Library, Search, X } from 'lucide-react'
import type { GlossaryTerm } from '../types'
import { glossary, glossaryCategories } from '../data/glossary'
import { usePageTitle } from '../lib/usePageTitle'

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function GlossaryPage() {
  usePageTitle('Data Engineering Glossary')
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState<string>('All')

  const query = searchParams.get('q') ?? ''

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const term of glossary) {
      counts.set(term.category, (counts.get(term.category) ?? 0) + 1)
    }
    return counts
  }, [])

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return glossary
      .filter((entry) => {
        if (category !== 'All' && entry.category !== category) return false
        if (terms.length === 0) return true
        const haystack = [
          entry.term,
          entry.definition,
          entry.related.join(' '),
          entry.category,
        ]
          .join(' ')
          .toLowerCase()
        return terms.every((term) => haystack.includes(term))
      })
      .sort((a, b) => a.term.localeCompare(b.term))
  }, [query, category])

  const groups = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>()
    for (const entry of filtered) {
      const letter = entry.term.charAt(0).toUpperCase()
      const list = map.get(letter)
      if (list) list.push(entry)
      else map.set(letter, [entry])
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [filtered])

  const availableLetters = useMemo(
    () =>
      Array.from(new Set(glossary.map((entry) => entry.term.charAt(0).toUpperCase())))
        .sort(),
    [],
  )

  function updateQuery(value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchParams({}, { replace: true })
    setCategory('All')
  }

  const hasFilters = query.trim() !== '' || category !== 'All'

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <Library className="h-3.5 w-3.5" aria-hidden="true" />
          Glossary
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
          Data engineering, decoded
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {glossary.length} plain-English definitions for the terms you will meet
          across the roadmap — from ingestion and orchestration to governance and
          data contracts. Search by term, browse by category, or follow the
          related links to build connections.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface/50 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search terms and definitions…"
            aria-label="Search glossary"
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
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-line bg-bg-soft/60 px-2.5 py-1 text-xs font-semibold text-muted">
            {filtered.length} of {glossary.length} terms
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:underline"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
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
          All categories
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${
              category === 'All' ? 'bg-bg/20 text-bg' : 'bg-bg-soft text-muted'
            }`}
          >
            {glossary.length}
          </span>
        </button>
        {glossaryCategories.map((name) => {
          const active = category === name
          return (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-transparent bg-fg text-bg'
                  : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-fg'
              }`}
            >
              {name}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-bg/20 text-bg' : 'bg-bg-soft text-muted'
                }`}
              >
                {categoryCounts.get(name) ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      <nav
        aria-label="Jump to glossary letter"
        className="mt-5 flex flex-wrap gap-1.5"
      >
        {availableLetters.map((letter) => {
          const present = groups.some(([group]) => group === letter)
          return (
            <a
              key={letter}
              href={`#glossary-letter-${letter}`}
              aria-disabled={!present}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-md border text-[11px] font-semibold transition ${
                present
                  ? 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-accent'
                  : 'pointer-events-none border-line/50 text-muted/40'
              }`}
            >
              {letter}
            </a>
          )
        })}
      </nav>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface/40 p-10 text-center">
          <Library className="mx-auto h-6 w-6 text-muted" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-semibold text-fg">
            No terms match that search
          </h2>
          <p className="mt-1 text-sm text-muted">
            Try a different keyword or clear the filters to browse all{' '}
            {glossary.length} definitions.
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
        <div className="mt-6 space-y-8">
          {groups.map(([letter, entries]) => (
            <section
              key={letter}
              id={`glossary-letter-${letter}`}
              className="scroll-mt-24"
            >
              <div className="flex items-center gap-3">
                <h2 className="font-display text-lg font-bold text-fg">
                  {letter}
                </h2>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
                <span className="text-[11px] text-muted">
                  {entries.length} {entries.length === 1 ? 'term' : 'terms'}
                </span>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {entries.map((entry) => (
                  <article
                    key={entry.term}
                    id={`glossary-${slugify(entry.term)}`}
                    className="flex scroll-mt-24 flex-col rounded-2xl border border-line bg-surface/60 p-4 transition hover:border-accent/30"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-fg">
                        {entry.term}
                      </h3>
                      <span className="shrink-0 rounded-full border border-line bg-bg-soft/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        {entry.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {entry.definition}
                    </p>
                    {entry.related.length > 0 ? (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Related
                        </span>
                        {entry.related.map((related) => (
                          <button
                            key={related}
                            type="button"
                            onClick={() => updateQuery(related)}
                            className="inline-flex items-center gap-0.5 rounded-md border border-line bg-bg-soft/60 px-1.5 py-0.5 text-[11px] font-medium text-muted transition hover:border-accent/40 hover:text-accent"
                          >
                            {related}
                            <ArrowUpRight
                              className="h-2.5 w-2.5"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
