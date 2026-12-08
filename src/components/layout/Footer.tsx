import { Link } from 'react-router-dom'
import { ArrowUp, Route } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft/60">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 text-slate-950">
              <Route className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-semibold text-fg">
              Data Engineering Roadmap
            </span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            A structured, practical journey from Python fundamentals to
            production-ready data platforms. Progress is stored locally in your
            browser — no account required.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/#roadmap" className="text-muted transition hover:text-fg">
                Roadmap
              </Link>
            </li>
            <li>
              <Link to="/projects" className="text-muted transition hover:text-fg">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/resources" className="text-muted transition hover:text-fg">
                Resources
              </Link>
            </li>
            <li>
              <Link to="/glossary" className="text-muted transition hover:text-fg">
                Glossary
              </Link>
            </li>
            <li>
              <Link to="/progress" className="text-muted transition hover:text-fg">
                My progress
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Trusted starting points
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href="https://docs.python.org/3/tutorial/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition hover:text-fg"
              >
                Python tutorial
              </a>
            </li>
            <li>
              <a
                href="https://github.com/DataTalksClub/data-engineering-zoomcamp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition hover:text-fg"
              >
                Data Engineering Zoomcamp
              </a>
            </li>
            <li>
              <a
                href="https://github.com/DataExpert-io/data-engineer-handbook"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition hover:text-fg"
              >
                Data Engineering Handbook
              </a>
            </li>
            <li>
              <a
                href="https://docs.getdbt.com/docs/get-started-dbt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition hover:text-fg"
              >
                dbt get started
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Built for learners. All linked resources are external and belong to
            their respective providers.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-line px-2.5 py-1.5 font-medium transition hover:bg-surface-2 hover:text-fg sm:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
