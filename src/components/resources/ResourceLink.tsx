import { ExternalLink } from 'lucide-react'
import type { Resource } from '../../types'
import { BookmarkButton } from '../ui/BookmarkButton'
import { resourceKindConfig } from '../ui/resourceKind'

function hostOf(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

export function ResourceLink({ resource }: { resource: Resource }) {
  const config = resourceKindConfig[resource.kind]
  const Icon = config.icon
  const host = hostOf(resource.href)

  return (
    <div className="group flex items-start gap-3 rounded-xl border border-line bg-surface/60 p-3 transition hover:border-accent/40 hover:bg-surface-2/50">
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-soft">
        <Icon className={`h-4 w-4 ${config.className}`} aria-hidden="true" />
      </span>
      <a
        href={resource.href}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-0 flex-1"
      >
        <span className="flex items-center gap-1.5 text-sm font-medium text-fg group-hover:text-accent">
          <span className="truncate">{resource.title}</span>
          <ExternalLink
            className="h-3.5 w-3.5 shrink-0 opacity-60"
            aria-hidden="true"
          />
        </span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
          <span className={config.className}>{config.label}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{resource.provider ?? host}</span>
        </span>
      </a>
      <BookmarkButton href={resource.href} title={resource.title} />
    </div>
  )
}
