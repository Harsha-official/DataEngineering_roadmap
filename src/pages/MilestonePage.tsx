import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  ListChecks,
  Lock,
  Sparkles,
  Target,
  Unlock,
} from 'lucide-react'
import type { Level, Milestone } from '../types'
import {
  milestoneById,
  milestoneBySlug,
  milestones,
} from '../data/curriculum'
import {
  arePrerequisitesMet,
  formatHours,
  getMilestoneProgress,
  getNextTopicInMilestone,
  isMilestoneComplete,
  levelRange,
  milestoneHours,
} from '../lib/selectors'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import { MilestoneIcon } from '../components/ui/MilestoneIcon'
import { ProgressBar } from '../components/ui/ProgressBar'
import { ProgressRing } from '../components/ui/ProgressRing'
import { ResourceLink } from '../components/resources/ResourceLink'
import { TopicAccordion } from '../components/milestone/TopicAccordion'
import { NotFoundPage } from './NotFoundPage'

type FilterValue = 'all' | Level

export function MilestonePage() {
  const { slug } = useParams<{ slug: string }>()
  const milestone = slug ? milestoneBySlug(slug) : undefined

  if (!milestone) return <NotFoundPage />

  return <MilestoneDetail key={milestone.id} milestone={milestone} />
}

function MilestoneDetail({ milestone }: { milestone: Milestone }) {
  const { completed } = useStore()
  const { hash } = useLocation()
  usePageTitle(`${milestone.title} · Milestone ${milestone.order}`)

  const firstOpen =
    milestone.topics.find((topic) => !completed.has(topic.id)) ??
    milestone.topics[0]

  const [open, setOpen] = useState<Set<string>>(
    () => new Set(firstOpen ? [firstOpen.id] : []),
  )
  const [filter, setFilter] = useState<FilterValue>('all')

  const index = milestones.findIndex((item) => item.id === milestone.id)
  const previous = index > 0 ? milestones[index - 1] : undefined
  const next = index >= 0 ? milestones[index + 1] : undefined

  const progress = getMilestoneProgress(milestone, completed)
  const complete = isMilestoneComplete(milestone, completed)
  const prereqMet = arePrerequisitesMet(milestone, completed)
  const nextTopic = getNextTopicInMilestone(milestone, completed)
  const hours = milestoneHours(milestone)
  const range = levelRange(milestone)

  const counts = useMemo(() => {
    const base: Record<Level, number> = {
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
    }
    for (const topic of milestone.topics) base[topic.level] += 1
    return base
  }, [milestone])

  const filteredTopics =
    filter === 'all'
      ? milestone.topics
      : milestone.topics.filter((topic) => topic.level === filter)

  useEffect(() => {
    const id = hash.replace(/^#/, '')
    if (!id) return
    if (!milestone.topics.some((topic) => topic.id === id)) return
    setOpen((current) => {
      if (current.has(id)) return current
      const nextSet = new Set(current)
      nextSet.add(id)
      return nextSet
    })
  }, [hash, milestone])

  function toggleOpen(id: string) {
    setOpen((current) => {
      const nextSet = new Set(current)
      if (nextSet.has(id)) nextSet.delete(id)
      else nextSet.add(id)
      return nextSet
    })
  }

  const filterOptions: { value: FilterValue; label: string; count: number }[] =
    [
      { value: 'all', label: 'All topics', count: milestone.topics.length },
      { value: 'Beginner', label: 'Beginner', count: counts.Beginner },
      {
        value: 'Intermediate',
        label: 'Intermediate',
        count: counts.Intermediate,
      },
      { value: 'Advanced', label: 'Advanced', count: counts.Advanced },
    ]

  const continueTarget = nextTopic ?? milestone.topics[0]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface/50 p-5 sm:p-7">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, color-mix(in srgb, ${milestone.accent} 26%, transparent), transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <Link
          to="/#roadmap"
          className="relative inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All milestones
        </Link>

        <div className="relative mt-4 grid gap-6 lg:grid-cols-[1fr_280px] lg:items-start">
          <div>
            <div className="flex items-start gap-4">
              <span
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  color: milestone.accent,
                  borderColor: `color-mix(in srgb, ${milestone.accent} 40%, var(--line))`,
                  background: `color-mix(in srgb, ${milestone.accent} 12%, transparent)`,
                }}
              >
                <MilestoneIcon icon={milestone.icon} className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: milestone.accent }}
                >
                  Milestone {milestone.order} of {milestones.length}
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-fg sm:text-3xl">
                  {milestone.title}
                </h1>
                <p className="mt-1 text-sm font-medium text-muted">
                  {milestone.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              {milestone.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-soft/50 px-2.5 py-1 text-muted">
                <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                {range.startsAt === range.endsAt
                  ? range.startsAt
                  : `${range.startsAt} → ${range.endsAt}`}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-soft/50 px-2.5 py-1 text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatHours(hours)} estimated
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-soft/50 px-2.5 py-1 text-muted">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {progress.done}/{progress.total} topics complete
              </span>
              {milestone.prerequisites.length === 0 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-soft/50 px-2.5 py-1 text-muted">
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                  No prerequisites
                </span>
              ) : prereqMet ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-300">
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                  Prerequisites met
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-amber-600 dark:text-amber-300">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Prerequisites pending
                </span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-bg-soft/60 p-4">
            <div className="flex items-center gap-4">
              <ProgressRing
                value={progress.percent}
                size={88}
                stroke={8}
                accent={milestone.accent}
              >
                <span className="font-display text-lg font-bold text-fg">
                  {progress.percent}%
                </span>
              </ProgressRing>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Milestone progress
                </p>
                <p className="mt-1 text-sm font-semibold text-fg">
                  {progress.done} of {progress.total} topics
                </p>
                <p className="text-xs text-muted">
                  {formatHours(hours)} total study time
                </p>
                {complete ? (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-300">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Milestone complete
                  </p>
                ) : null}
              </div>
            </div>
            <ProgressBar
              value={progress.percent}
              accent={milestone.accent}
              className="mt-4"
              label="Milestone progress"
            />
            {continueTarget ? (
              <Link
                to={`/milestone/${milestone.slug}#${continueTarget.id}`}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-fg px-3 py-2 text-xs font-semibold text-bg transition hover:opacity-90"
              >
                {nextTopic
                  ? progress.done > 0
                    ? 'Continue milestone'
                    : 'Start this milestone'
                  : 'Review completed topics'}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-fg">
                Curriculum
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {filteredTopics.length} of {milestone.topics.length} topics
                shown. Check topics off as you finish them.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setOpen(new Set(filteredTopics.map((topic) => topic.id)))
                }
                className="rounded-lg border border-line bg-surface/60 px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent/40 hover:text-fg"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={() => setOpen(new Set())}
                className="rounded-lg border border-line bg-surface/60 px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-accent/40 hover:text-fg"
              >
                Collapse all
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter topics by level"
            className="mt-3 flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const active = filter === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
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

          <div className="mt-4 space-y-3">
            {filteredTopics.map((topic) => {
              const fullIndex = milestone.topics.findIndex(
                (item) => item.id === topic.id,
              )
              const previousTopic =
                fullIndex > 0 ? milestone.topics[fullIndex - 1] : undefined
              return (
                <TopicAccordion
                  key={topic.id}
                  topic={topic}
                  milestone={milestone}
                  previousTopic={previousTopic}
                  open={open.has(topic.id)}
                  onToggle={() => toggleOpen(topic.id)}
                />
              )
            })}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link
                to={`/milestone/${previous.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-surface/60 p-3.5 transition hover:border-accent/40"
              >
                <ChevronLeft
                  className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent"
                  aria-hidden="true"
                />
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-soft"
                  style={{ color: previous.accent }}
                >
                  <MilestoneIcon icon={previous.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Previous milestone
                  </span>
                  <span className="block truncate text-sm font-semibold text-fg group-hover:text-accent">
                    {previous.title}
                  </span>
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                to={`/milestone/${next.slug}`}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-line bg-surface/60 p-3.5 text-right transition hover:border-accent/40"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Next milestone
                  </span>
                  <span className="block truncate text-sm font-semibold text-fg group-hover:text-accent">
                    {next.title}
                  </span>
                </span>
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-soft"
                  style={{ color: next.accent }}
                >
                  <MilestoneIcon icon={next.icon} className="h-4 w-4" />
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                to="/projects"
                className="group flex items-center justify-end gap-2 rounded-2xl border border-line bg-surface/60 p-3.5 text-right transition hover:border-accent/40"
              >
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Finish the roadmap
                  </span>
                  <span className="block text-sm font-semibold text-fg group-hover:text-accent">
                    Explore capstone projects
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 text-muted transition group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Target className="h-4 w-4 text-accent" aria-hidden="true" />
              Learning outcomes
            </h2>
            <ul className="mt-3 space-y-2">
              {milestone.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
              Prerequisites
            </h2>
            {milestone.prerequisites.length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                This is a starting milestone — dive straight in, no prior
                knowledge required.
              </p>
            ) : (
              <>
                {!prereqMet ? (
                  <p className="mt-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-2 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
                    Some prerequisites are unfinished. You can preview this
                    milestone, but earlier material will make it easier.
                  </p>
                ) : null}
                <div className="mt-3 space-y-2">
                  {milestone.prerequisites.map((id) => {
                    const prerequisite = milestoneById(id)
                    if (!prerequisite) return null
                    const met = isMilestoneComplete(prerequisite, completed)
                    return (
                      <Link
                        key={id}
                        to={`/milestone/${prerequisite.slug}`}
                        className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft/50 p-2.5 text-xs transition hover:border-accent/40"
                      >
                        <span
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface/60"
                          style={{ color: prerequisite.accent }}
                        >
                          <MilestoneIcon
                            icon={prerequisite.icon}
                            className="h-3.5 w-3.5"
                          />
                        </span>
                        <span className="min-w-0 flex-1 truncate font-medium text-fg">
                          {prerequisite.title}
                        </span>
                        {met ? (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                            aria-label="Completed"
                          />
                        ) : (
                          <Lock
                            className="h-3.5 w-3.5 shrink-0 text-muted"
                            aria-label="Not completed"
                          />
                        )}
                      </Link>
                    )
                  })}
                </div>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
              Tools you will use
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {milestone.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-line bg-bg-soft/60 px-2 py-1 text-[11px] font-medium text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
              Milestone resources
            </h2>
            <div className="mt-3 space-y-2">
              {milestone.resources.map((resource) => (
                <ResourceLink key={resource.href} resource={resource} />
              ))}
            </div>
          </div>

          {milestone.extras?.map((extra) => (
            <div
              key={extra.title}
              className="rounded-2xl border border-line bg-surface/60 p-4"
            >
              <h2 className="flex items-center gap-2 text-sm font-semibold text-fg">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                {extra.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {extra.body}
              </p>
              {extra.items ? (
                <ul className="mt-2 space-y-1.5">
                  {extra.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </aside>
      </div>
    </div>
  )
}
