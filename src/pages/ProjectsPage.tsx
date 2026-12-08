import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Boxes,
  FolderGit2,
  ListChecks,
  Package,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react'
import type { Level, Project } from '../types'
import { projects } from '../data/projects'
import { usePageTitle } from '../lib/usePageTitle'
import { LevelBadge } from '../components/ui/LevelBadge'
import { Modal } from '../components/ui/Modal'
import { ResourceLink } from '../components/resources/ResourceLink'

type FilterValue = 'all' | Level

export function ProjectsPage() {
  usePageTitle('Portfolio Projects')
  const [filter, setFilter] = useState<FilterValue>('all')
  const [selected, setSelected] = useState<Project | null>(null)

  const counts = useMemo(() => {
    const base: Record<Level, number> = {
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
    }
    for (const project of projects) base[project.level] += 1
    return base
  }, [])

  const filtered =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.level === filter)

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: 'all', label: 'All projects', count: projects.length },
    { value: 'Beginner', label: 'Beginner', count: counts.Beginner },
    {
      value: 'Intermediate',
      label: 'Intermediate',
      count: counts.Intermediate,
    },
    { value: 'Advanced', label: 'Advanced', count: counts.Advanced },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          Portfolio projects
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
          Projects that prove your skills
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Reading about data engineering is not the same as doing it. Work
          through these projects as you progress, from cleaning your first CSV
          to shipping a production-style lakehouse pipeline. Each one includes a
          problem statement, architecture, step-by-step plan and the exact
          skills it demonstrates.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Guided projects', value: projects.length },
          { label: 'Beginner builds', value: counts.Beginner },
          { label: 'Intermediate builds', value: counts.Intermediate },
          { label: 'Advanced builds', value: counts.Advanced },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface/60 p-4"
          >
            <p className="font-display text-xl font-bold text-fg">
              {stat.value}
            </p>
            <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div
        role="group"
        aria-label="Filter projects by level"
        className="mt-7 flex flex-wrap gap-2"
      >
        {filterOptions.map((option) => {
          const active = filter === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'border-transparent bg-fg text-bg'
                  : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-fg'
              }`}
            >
              {option.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-bg/20 text-bg' : 'bg-bg-soft text-muted'
                }`}
              >
                {option.count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => {
          const index = projects.findIndex((item) => item.id === project.id)
          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`group flex scroll-mt-24 flex-col rounded-2xl border bg-surface/60 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 ${
                project.capstone ? 'border-violet-400/40' : 'border-line'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  Project {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-wrap items-center gap-1.5">
                  {project.capstone ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-300">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Capstone
                    </span>
                  ) : null}
                  <LevelBadge level={project.level} />
                </span>
              </div>

              <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-fg group-hover:text-accent">
                {project.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-bg-soft/60 px-1.5 py-0.5 text-[11px] font-medium text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                <span className="text-[11px] text-muted">
                  {project.steps.length} steps · {project.skills.length} skills
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg-soft/60 px-2.5 py-1.5 text-xs font-semibold text-fg transition hover:border-accent/40 hover:text-accent"
                >
                  View details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? 'Project'}
        description={selected?.summary}
        size="lg"
      >
        {selected ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <LevelBadge level={selected.level} />
              {selected.capstone ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Capstone
                </span>
              ) : null}
              {selected.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-bg-soft/60 px-1.5 py-0.5 text-[11px] font-medium text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                <Target className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                The problem
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg/90">
                {selected.problem}
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                <Boxes className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Architecture
              </h3>
              <ol className="mt-2 space-y-2">
                {selected.architecture.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-fg/90"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-line bg-bg-soft text-[10px] font-bold text-accent">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                <ListChecks
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                Implementation steps
              </h3>
              <ol className="mt-2 space-y-2">
                {selected.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg/90"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-bg-soft text-[10px] font-bold text-muted">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-dashed border-line bg-bg-soft/40 p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                <Package className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                What you will deliver
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg/90">
                {selected.output}
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                <Wrench className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Skills demonstrated
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-bg-soft/60 px-2.5 py-1 text-[11px] font-medium text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {selected.reference ? (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Reference
                </h3>
                <div className="mt-2">
                  <ResourceLink resource={selected.reference} />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
