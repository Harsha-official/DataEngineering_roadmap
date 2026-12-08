import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useStore } from '../../lib/store'

export function BookmarkButton({
  href,
  title,
  className = '',
}: {
  href: string
  title: string
  className?: string
}) {
  const { bookmarks, toggleBookmark } = useStore()
  const saved = bookmarks.has(href)

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(href)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from bookmarks` : `Bookmark ${title}`}
      title={saved ? 'Remove bookmark' : 'Bookmark resource'}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
        saved
          ? 'border-amber-400/40 bg-amber-400/10 text-amber-500 dark:text-amber-300'
          : 'border-line text-muted hover:border-amber-400/40 hover:text-amber-500 dark:hover:text-amber-300'
      } ${className}`}
    >
      {saved ? (
        <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Bookmark className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  )
}
