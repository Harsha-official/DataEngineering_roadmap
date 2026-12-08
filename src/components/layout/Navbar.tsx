import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LogIn, Menu, Route, Search, User, X } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { SearchDialog } from './SearchDialog'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { to: '/projects', label: 'Projects' },
  { to: '/resources', label: 'Resources' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/progress', label: 'Progress' },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-surface-2 text-fg'
      : 'text-muted hover:bg-surface-2/60 hover:text-fg'
  }`

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg"
          aria-label="Data Engineering Roadmap home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20">
            <Route className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-semibold text-fg">
              Data Engineering
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Roadmap
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link to="/#roadmap" className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface-2/60 hover:text-fg">
            Roadmap
          </Link>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to="/account"
              className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-surface/60 px-2 text-sm text-muted transition hover:bg-surface-2 hover:text-fg sm:inline-flex"
              aria-label="Your account"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-cyan-300 to-violet-500 text-[11px] font-bold text-slate-950">
                {(user.email ?? '?').charAt(0).toUpperCase()}
              </span>
              <span className="hidden max-w-[130px] truncate text-xs font-medium md:inline">
                {user.email}
              </span>
            </Link>
          ) : (
            <Link
              to="/login"
              state={{ from: location.pathname }}
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-line bg-surface/60 px-2.5 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-fg sm:inline-flex"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Sign in</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              setSearchOpen(true)
            }}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface/60 px-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg sm:px-3"
            aria-label="Search topics and technologies"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line bg-bg-soft px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted md:inline">
              Ctrl K
            </kbd>
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface/60 text-muted transition hover:bg-surface-2 hover:text-fg lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="animate-fade-in border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              to="/#roadmap"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-fg"
            >
              Roadmap
            </Link>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="my-1 h-px bg-line" aria-hidden="true" />
            {user ? (
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-fg"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-cyan-300 to-violet-500 text-[11px] font-bold text-slate-950">
                  {(user.email ?? '?').charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1 truncate">{user.email}</span>
                <User className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/login"
                state={{ from: location.pathname }}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-accent transition hover:bg-surface-2"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Sign in to sync progress
              </Link>
            )}
          </nav>
        </div>
      ) : null}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
