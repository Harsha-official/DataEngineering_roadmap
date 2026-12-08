import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  Cloud,
  CloudOff,
  Flame,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { milestones } from '../data/curriculum'
import { isMilestoneComplete } from '../lib/selectors'
import { useAuth } from '../lib/auth'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

const syncMeta = {
  local: {
    label: 'Local only',
    className: 'border-line bg-bg-soft/60 text-muted',
  },
  syncing: {
    label: 'Syncing…',
    className: 'border-accent/30 bg-accent/10 text-accent',
  },
  synced: {
    label: 'Synced',
    className:
      'border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300',
  },
  error: {
    label: 'Sync error',
    className: 'border-rose-400/30 bg-rose-400/10 text-rose-600 dark:text-rose-300',
  },
} as const

export function AccountPage() {
  usePageTitle('Your Account')
  const { user, loading, signOut } = useAuth()
  const {
    completed,
    completedCount,
    bookmarks,
    streak,
    syncStatus,
    syncError,
    lastSyncedAt,
  } = useStore()
  const [signingOut, setSigningOut] = useState(false)

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2
          className="h-6 w-6 animate-spin text-accent"
          aria-label="Loading"
        />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center justify-center px-4 py-16 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl border border-line bg-surface/60 text-accent">
          <Cloud className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-fg">
          Sign in to sync your progress
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          You are browsing as a guest. Your progress is saved in this browser
          only. Sign in with email to keep it across devices.
        </p>
        <div className="mt-6 flex w-full flex-col gap-2">
          <Link
            to="/login"
            state={{ from: '/account' }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            Sign in or create an account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/progress"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-accent/40"
          >
            Stay as guest
          </Link>
        </div>
      </div>
    )
  }

  const initial = (user.email ?? '?').charAt(0).toUpperCase()
  const completedMilestones = milestones.filter((milestone) =>
    isMilestoneComplete(milestone, completed),
  ).length
  const meta = syncMeta[syncStatus]

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 font-display text-xl font-bold text-slate-950">
            {initial}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Your account
            </p>
            <h1 className="truncate font-display text-2xl font-bold text-fg">
              {user.email}
            </h1>
            <span
              className={`mt-1 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${meta.className}`}
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="h-3 w-3 animate-spin" aria-hidden="true" />
              ) : syncStatus === 'synced' ? (
                <Cloud className="h-3 w-3" aria-hidden="true" />
              ) : syncStatus === 'error' ? (
                <AlertCircle className="h-3 w-3" aria-hidden="true" />
              ) : (
                <CloudOff className="h-3 w-3" aria-hidden="true" />
              )}
              {meta.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/progress"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface/60 px-3.5 py-2 text-xs font-semibold text-fg transition hover:border-accent/40"
          >
            View progress
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={async () => {
              setSigningOut(true)
              await signOut()
              setSigningOut(false)
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface/60 px-3.5 py-2 text-xs font-semibold text-muted transition hover:border-rose-400/30 hover:text-rose-600 disabled:opacity-60 dark:hover:text-rose-300"
          >
            {signingOut ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Sign out
          </button>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: Check,
            label: 'Topics completed',
            value: completedCount,
            tone: 'text-emerald-500 dark:text-emerald-300',
          },
          {
            icon: Trophy,
            label: 'Milestones complete',
            value: `${completedMilestones}/${milestones.length}`,
            tone: 'text-violet-500 dark:text-violet-300',
          },
          {
            icon: Bookmark,
            label: 'Bookmarked resources',
            value: bookmarks.size,
            tone: 'text-amber-500 dark:text-amber-300',
          },
          {
            icon: Flame,
            label: 'Day streak',
            value: streak,
            tone: 'text-orange-500 dark:text-orange-300',
          },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-surface/60 p-4"
            >
              <Icon
                className={`h-4 w-4 ${stat.tone}`}
                aria-hidden="true"
              />
              <p className="mt-2 font-display text-xl font-bold text-fg">
                {stat.value}
              </p>
              <p className="text-xs text-muted">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {syncStatus === 'error' && syncError ? (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-400/5 p-4 text-xs leading-relaxed text-rose-600 dark:text-rose-300"
        >
          <p className="flex items-center gap-1.5 font-semibold">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Cloud sync failed
          </p>
          <p className="mt-1.5">{syncError}</p>
          <p className="mt-1.5 text-rose-600/80 dark:text-rose-300/80">
            Make sure you ran the SQL in{' '}
            <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">
              supabase/schema.sql
            </code>{' '}
            and that row-level security policies are enabled. Progress is still
            saved locally in this browser.
          </p>
        </div>
      ) : null}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
            <RefreshCw className="h-4 w-4 text-accent" aria-hidden="true" />
            Sync details
          </h2>
          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Status</dt>
              <dd className="font-medium text-fg">{meta.label}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Last synced</dt>
              <dd className="font-medium text-fg">
                {lastSyncedAt
                  ? new Date(lastSyncedAt).toLocaleString()
                  : 'Not synced yet'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Email verified</dt>
              <dd className="inline-flex items-center gap-1 font-medium text-fg">
                {user.email_confirmed_at ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-500"
                      aria-hidden="true"
                    />
                    Yes
                  </>
                ) : (
                  'Pending confirmation'
                )}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-muted">User ID</dt>
              <dd className="truncate font-mono text-[11px] text-fg">
                {user.id}
              </dd>
            </div>
          </dl>
          <p className="mt-3 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
            Changes save to Supabase about a second after you finish editing.
            Data is stored in the <code>user_data</code> table.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
            How your data works
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
            {[
              'Your first sign-in merges progress saved in this browser into your account.',
              'Completed topics, streaks and bookmarks sync automatically from then on.',
              'Row-level security means only your signed-in account can read or write your row.',
              'Signing out keeps a local copy in this browser; your cloud data is untouched.',
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Lock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg-soft/60 px-2.5 py-1.5 text-[11px] font-semibold text-fg transition hover:border-accent/40"
            >
              Portfolio projects
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg-soft/60 px-2.5 py-1.5 text-[11px] font-semibold text-fg transition hover:border-accent/40"
            >
              Saved resources
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
