import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { useAuth } from './auth'
import { supabase } from './supabase'

type Theme = 'dark' | 'light'
export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error'

const KEYS = {
  completed: 'der:progress',
  bookmarks: 'der:bookmarks',
  theme: 'der:theme',
  visits: 'der:visits',
  lastUser: 'der:lastUser',
} as const

function readArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === 'string')
      : []
  } catch {
    return []
  }
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function readTheme(): Theme {
  try {
    return localStorage.getItem(KEYS.theme) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function todayKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function computeStreak(visits: string[], now = new Date()): number {
  if (visits.length === 0) return 0
  const set = new Set(visits)
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (!set.has(todayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  let streak = 0
  while (set.has(todayKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

interface StoreValue {
  completed: Set<string>
  completedCount: number
  toggleTopic: (id: string) => void
  bookmarks: Set<string>
  toggleBookmark: (href: string) => void
  theme: Theme
  toggleTheme: () => void
  visits: string[]
  streak: number
  resetProgress: () => void
  syncStatus: SyncStatus
  syncError: string | null
  lastSyncedAt: string | null
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [completed, setCompleted] = useState<Set<string>>(
    () => new Set(readArray(KEYS.completed)),
  )
  const [bookmarks, setBookmarks] = useState<Set<string>>(
    () => new Set(readArray(KEYS.bookmarks)),
  )
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [visits, setVisits] = useState<string[]>(() => {
    const stored = readArray(KEYS.visits)
    const today = todayKey()
    return stored.includes(today) ? stored : [...stored, today]
  })
  const [hydratedUserId, setHydratedUserId] = useState<string | null>(null)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local')
  const [syncError, setSyncError] = useState<string | null>(null)
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.completed, JSON.stringify([...completed]))
    } catch {
      /* storage unavailable */
    }
  }, [completed])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.bookmarks, JSON.stringify([...bookmarks]))
    } catch {
      /* storage unavailable */
    }
  }, [bookmarks])

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.visits, JSON.stringify(visits))
    } catch {
      /* storage unavailable */
    }
  }, [visits])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(KEYS.theme, theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  useEffect(() => {
    const today = todayKey()
    setVisits((current) =>
      current.includes(today) ? current : [...current, today],
    )
  }, [])

  const userId = user?.id

  useEffect(() => {
    if (!supabase || !userId) {
      setHydratedUserId(null)
      setSyncStatus('local')
      setSyncError(null)
      return
    }

    let cancelled = false
    setSyncStatus('syncing')
    setSyncError(null)
    const client = supabase

    const hydrate = async () => {
      const { data, error } = await client
        .from('user_data')
        .select('completed, bookmarks, visits')
        .eq('user_id', userId)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        setSyncStatus('error')
        setSyncError(error.message)
        return
      }

      const lastUser = localStorage.getItem(KEYS.lastUser)
      const allowMerge = !lastUser || lastUser === userId
      const remote = data as {
        completed?: unknown
        bookmarks?: unknown
        visits?: unknown
      } | null

      const remoteCompleted = toStringArray(remote?.completed)
      const remoteBookmarks = toStringArray(remote?.bookmarks)
      const remoteVisits = toStringArray(remote?.visits)

      let nextCompleted: Set<string>
      let nextBookmarks: Set<string>
      let nextVisits: string[]

      if (remote) {
        nextCompleted = allowMerge
          ? new Set([...remoteCompleted, ...completed])
          : new Set(remoteCompleted)
        nextBookmarks = allowMerge
          ? new Set([...remoteBookmarks, ...bookmarks])
          : new Set(remoteBookmarks)
        nextVisits = allowMerge
          ? Array.from(new Set([...remoteVisits, ...visits]))
          : remoteVisits
      } else if (allowMerge) {
        nextCompleted = new Set(completed)
        nextBookmarks = new Set(bookmarks)
        nextVisits = visits
      } else {
        nextCompleted = new Set()
        nextBookmarks = new Set()
        nextVisits = []
      }

      setCompleted(nextCompleted)
      setBookmarks(nextBookmarks)
      setVisits(nextVisits)
      localStorage.setItem(KEYS.lastUser, userId)
      setHydratedUserId(userId)
      setSyncStatus('synced')
    }

    void hydrate()

    return () => {
      cancelled = true
    }
  }, [userId])

  useEffect(() => {
    if (!supabase || !userId || hydratedUserId !== userId) return

    const client = supabase
    setSyncStatus('syncing')
    const timer = window.setTimeout(() => {
      void (async () => {
        const { error } = await client.from('user_data').upsert(
          {
            user_id: userId,
            completed: [...completed],
            bookmarks: [...bookmarks],
            visits,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' },
        )

        if (error) {
          setSyncStatus('error')
          setSyncError(error.message)
        } else {
          setSyncStatus('synced')
          setSyncError(null)
          setLastSyncedAt(new Date().toISOString())
        }
      })()
    }, 700)

    return () => window.clearTimeout(timer)
  }, [completed, bookmarks, visits, hydratedUserId, userId])

  const toggleTopic = useCallback((id: string) => {
    setCompleted((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const toggleBookmark = useCallback((href: string) => {
    setBookmarks((current) => {
      const next = new Set(current)
      if (next.has(href)) next.delete(href)
      else next.add(href)
      return next
    })
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const resetProgress = useCallback(() => {
    setCompleted(new Set())
  }, [])

  const value = useMemo<StoreValue>(
    () => ({
      completed,
      completedCount: completed.size,
      toggleTopic,
      bookmarks,
      toggleBookmark,
      theme,
      toggleTheme,
      visits,
      streak: computeStreak(visits),
      resetProgress,
      syncStatus,
      syncError,
      lastSyncedAt,
    }),
    [
      completed,
      toggleTopic,
      bookmarks,
      toggleBookmark,
      theme,
      toggleTheme,
      visits,
      resetProgress,
      syncStatus,
      syncError,
      lastSyncedAt,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore must be used inside StoreProvider')
  return value
}

export type { Theme }
