import {
  BookMarked,
  BookOpen,
  FolderGit2,
  GraduationCap,
  Play,
  Target,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ResourceKind } from '../../types'

export const resourceKindConfig: Record<
  ResourceKind,
  { label: string; icon: LucideIcon; className: string }
> = {
  docs: {
    label: 'Official docs',
    icon: BookOpen,
    className: 'text-sky-600 dark:text-sky-300',
  },
  video: {
    label: 'Video course',
    icon: Play,
    className: 'text-rose-600 dark:text-rose-300',
  },
  course: {
    label: 'Free course',
    icon: GraduationCap,
    className: 'text-violet-600 dark:text-violet-300',
  },
  practice: {
    label: 'Practice',
    icon: Target,
    className: 'text-emerald-600 dark:text-emerald-300',
  },
  repo: {
    label: 'Repository',
    icon: FolderGit2,
    className: 'text-amber-600 dark:text-amber-300',
  },
  book: {
    label: 'Book',
    icon: BookMarked,
    className: 'text-orange-600 dark:text-orange-300',
  },
}
