import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  CornerDownLeft,
  FolderKanban,
  Link2,
  ListChecks,
  MapPin,
  Search,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { SearchItem, SearchType } from '../../lib/search'
import { runSearch } from '../../lib/search'

const typeConfig: Record<
  SearchType,
  { icon: LucideIcon; className: string }
> = {
  Milestone: { icon: MapPin, className: 'text-cyan-500 dark:text-cyan-300' },
  Topic: { icon: ListChecks, className: 'text-violet-500 dark:text-violet-300' },
  Project: {
    icon: FolderKanban,
    className: 'text-amber-500 dark:text-amber-300',
  },
  Resource: { icon: Link2, className: 'text-emerald-500 dark:text-emerald-300' },
  Glossary: { icon: BookOpen, className: 'text-rose-500 dark:text-rose-300' },
}

const suggestions = ['Python', 'SQL joins', 'Airflow DAG', 'Kafka', 'Delta Lake', 'dbt tests']

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => runSearch(query), [query])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) return null

  const select = (item: SearchItem) => {
    navigate(item.href)
    onClose()
    setQuery('')
  }

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault()
      select(results[activeIndex])
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/65 p-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the roadmap"
        className="animate-pop-in flex max-h-[76vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            type="search"
            placeholder="Search topics, milestones, projects, resources…"
            aria-label="Search topics and technologies"
            className="h-14 w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition hover:bg-surface-2 hover:text-fg"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {query.trim() === '' ? (
            <div className="p-3">
              <p className="px-1 text-xs font-semibold uppercase tracking-wide text-muted">
                Try searching for
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setQuery(suggestion)
                      inputRef.current?.focus()
                    }}
                    className="rounded-full border border-line bg-surface-2/50 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-accent/40 hover:text-fg"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <p className="mt-4 px-1 text-xs text-muted">
                Search across 12 milestones, every topic, projects, resources and
                glossary terms.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-10 text-center">
              <p className="text-sm font-medium text-fg">No results found</p>
              <p className="mt-1 text-xs text-muted">
                Try a technology name like “Spark”, “Snowflake” or “dbt”.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results">
              {results.map((item, index) => {
                const config = typeConfig[item.type]
                const Icon = config.icon
                return (
                  <li key={item.id} role="option" aria-selected={index === activeIndex}>
                    <button
                      type="button"
                      onClick={() => select(item)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        index === activeIndex ? 'bg-surface-2' : 'hover:bg-surface-2/60'
                      }`}
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-soft">
                        <Icon className={`h-4 w-4 ${config.className}`} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-fg">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {item.subtitle}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-md border border-line px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        {item.type}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border border-line bg-bg-soft px-1.5 py-0.5 font-sans">
              ↑
            </kbd>
            <kbd className="rounded border border-line bg-bg-soft px-1.5 py-0.5 font-sans">
              ↓
            </kbd>
            navigate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
            open
            <span aria-hidden="true">·</span>
            esc close
          </span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
