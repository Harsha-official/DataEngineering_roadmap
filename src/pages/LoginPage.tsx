import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  Cloud,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'
import { useAuth } from '../lib/auth'
import { usePageTitle } from '../lib/usePageTitle'

type Mode = 'signin' | 'signup'

const benefits = [
  {
    icon: Cloud,
    title: 'Progress on every device',
    body: 'Completed topics and streaks sync to your account, so switching laptops or phones never loses your place.',
  },
  {
    icon: Bookmark,
    title: 'Bookmarks that follow you',
    body: 'Save resources once and find them again wherever you sign in.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    body: 'Your data lives in your own Supabase project, protected by row-level security. Only you can read or write it.',
  },
]

export function LoginPage() {
  usePageTitle('Sign in')
  const { user, loading, configured, signIn, signUp, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from =
    (location.state as { from?: string } | null)?.from ?? '/account'

  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setNotice(null)

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setError('Enter your email address.')
      return
    }
    if (password.length < 6) {
      setError('Passwords must be at least 6 characters.')
      return
    }
    if (mode === 'signup' && password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    const result =
      mode === 'signin'
        ? await signIn(trimmedEmail, password)
        : await signUp(trimmedEmail, password)
    setSubmitting(false)

    if (result.error) {
      setError(result.error)
      return
    }

    if (mode === 'signup' && result.needsConfirmation) {
      setNotice(
        'Account created. Check your inbox for a confirmation email, then sign in.',
      )
      setMode('signin')
      setConfirm('')
      return
    }

    navigate(from, { replace: true })
  }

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

  if (user) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center justify-center px-4 py-16 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-500 dark:text-emerald-300">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-fg">
          You are signed in
        </h1>
        <p className="mt-1 text-sm text-muted">
          Signed in as <span className="font-semibold text-fg">{user.email}</span>
        </p>
        <div className="mt-6 flex w-full flex-col gap-2">
          <Link
            to="/account"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            Go to your account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/progress"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-accent/40"
          >
            View progress
          </Link>
          <button
            type="button"
            onClick={() => {
              void signOut()
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition hover:text-fg"
          >
            Sign out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_420px] lg:items-start lg:px-8">
      <div className="max-w-xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
          Your account
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
          Keep your progress, everywhere
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Sign in with email to sync completed topics, streaks and bookmarks
          across devices. Your first sign-in merges the progress already saved in
          this browser into your account.
        </p>

        <div className="mt-7 space-y-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div key={benefit.title} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface/60 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-fg">
                    {benefit.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {benefit.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {!configured ? (
          <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
            <p className="flex items-center gap-1.5 font-semibold">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Supabase is not configured yet
            </p>
            <p className="mt-1.5">
              Add <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">VITE_SUPABASE_URL</code> and{' '}
              <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">VITE_SUPABASE_ANON_KEY</code> to{' '}
              <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">.env.local</code>, then restart the dev
              server. Progress still saves locally in the meantime.
            </p>
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-line bg-surface/70 p-5 shadow-xl shadow-black/10 sm:p-6">
        <div className="flex rounded-xl border border-line bg-bg-soft/60 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('signin')
              setError(null)
              setNotice(null)
            }}
            aria-pressed={mode === 'signin'}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
              mode === 'signin'
                ? 'bg-surface text-fg shadow-sm'
                : 'text-muted hover:text-fg'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setError(null)
              setNotice(null)
            }}
            aria-pressed={mode === 'signup'}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
              mode === 'signup'
                ? 'bg-surface text-fg shadow-sm'
                : 'text-muted hover:text-fg'
            }`}
          >
            Create account
          </button>
        </div>

        <h2 className="mt-5 font-display text-xl font-bold text-fg">
          {mode === 'signin' ? 'Welcome back' : 'Create your account'}
        </h2>
        <p className="mt-1 text-xs text-muted">
          {mode === 'signin'
            ? 'Sign in to sync your roadmap progress.'
            : 'Use an email and a password of at least 6 characters.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <label className="block">
            <span className="text-xs font-semibold text-fg">Email</span>
            <span className="relative mt-1.5 block">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-line bg-bg-soft/60 py-2.5 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-fg">Password</span>
            <span className="relative mt-1.5 block">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete={
                  mode === 'signin' ? 'current-password' : 'new-password'
                }
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-xl border border-line bg-bg-soft/60 py-2.5 pl-9 pr-10 text-sm text-fg placeholder:text-muted focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition hover:bg-surface-2 hover:text-fg"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </span>
          </label>

          {mode === 'signup' ? (
            <label className="block">
              <span className="text-xs font-semibold text-fg">
                Confirm password
              </span>
              <span className="relative mt-1.5 block">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  placeholder="Repeat your password"
                  className="w-full rounded-xl border border-line bg-bg-soft/60 py-2.5 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </span>
            </label>
          ) : null}

          {error ? (
            <p
              role="alert"
              className="flex items-start gap-1.5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs leading-relaxed text-rose-600 dark:text-rose-300"
            >
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              {error}
            </p>
          ) : null}

          {notice ? (
            <p
              role="status"
              className="flex items-start gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs leading-relaxed text-emerald-700 dark:text-emerald-300"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              {notice}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting || !configured}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : mode === 'signin' ? (
              <LogIn className="h-4 w-4" aria-hidden="true" />
            ) : (
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            )}
            {submitting
              ? 'Please wait…'
              : mode === 'signin'
                ? 'Sign in'
                : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-muted">
          {mode === 'signin' ? 'New here? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin')
              setError(null)
              setNotice(null)
            }}
            className="font-semibold text-accent hover:underline"
          >
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>

        <div className="mt-5 border-t border-line pt-4 text-center">
          <Link
            to="/progress"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition hover:text-fg"
          >
            Continue without an account
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
