import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Layers,
  Milestone as MilestoneIconGlyph,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { milestones, totalHours } from '../../data/curriculum'
import { useStore } from '../../lib/store'
import {
  formatHours,
  getNextTopic,
  getOverallProgress,
  isMilestoneComplete,
} from '../../lib/selectors'
import { MilestoneIcon } from '../ui/MilestoneIcon'
import { ProgressBar } from '../ui/ProgressBar'
import { ProgressRing } from '../ui/ProgressRing'

export function Hero() {
  const { completed, streak } = useStore()
  const overall = getOverallProgress(completed)
  const next = getNextTopic(completed)
  const completedMilestones = milestones.filter((milestone) =>
    isMilestoneComplete(milestone, completed),
  ).length

  const startHref = next
    ? `/milestone/${next.milestone.slug}#${next.topic.id}`
    : '/projects'

  const stats = [
    {
      icon: CheckCircle2,
      label: 'Roadmap completion',
      value: `${overall.percent}%`,
      hint: `${overall.done} of ${overall.total} topics`,
      accent: 'text-cyan-500 dark:text-cyan-300',
    },
    {
      icon: Layers,
      label: 'Learning milestones',
      value: String(milestones.length),
      hint: `${completedMilestones} completed`,
      accent: 'text-violet-500 dark:text-violet-300',
    },
    {
      icon: MilestoneIconGlyph,
      label: 'Completed topics',
      value: String(overall.done),
      hint: `${overall.total - overall.done} still to explore`,
      accent: 'text-emerald-500 dark:text-emerald-300',
    },
    {
      icon: Clock,
      label: 'Estimated duration',
      value: formatHours(Math.round(totalHours)),
      hint: 'Self-paced · 12 milestones',
      accent: 'text-amber-500 dark:text-amber-300',
    },
  ]

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 pb-2 pt-12 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Interactive data engineering roadmap
            </span>

            <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.08] text-fg sm:text-5xl lg:text-[3.4rem]">
              Your Journey to Becoming a{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                Data Engineer
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A structured, practical roadmap to learn Data Engineering from zero
              to production-ready skills.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to={startHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
              >
                Start Learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#roadmap"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-fg transition hover:border-accent/40 hover:bg-surface-2"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Roadmap
              </a>
            </div>

            <p className="mt-4 text-xs text-muted">
              No account needed · progress and bookmarks stay in your browser
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-5 shadow-2xl shadow-black/10 backdrop-blur sm:p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                  Live progress
                </p>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-300"
                  title="Consecutive days visiting the roadmap"
                >
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  {streak} day{streak === 1 ? '' : 's'} streak
                </span>
              </div>

              <div className="relative mt-4 flex items-center gap-5">
                <ProgressRing value={overall.percent} size={116} stroke={10}>
                  <span className="font-display text-2xl font-bold text-fg">
                    {overall.percent}%
                  </span>
                  <span className="text-[10px] uppercase tracking-wide text-muted">
                    complete
                  </span>
                </ProgressRing>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold text-fg">
                    {overall.done} of {overall.total} topics
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {completedMilestones} of {milestones.length} milestones
                    completed
                  </p>
                  <div className="mt-3 flex items-center gap-1.5">
                    {milestones.map((milestone) => {
                      const complete = isMilestoneComplete(milestone, completed)
                      return (
                        <span
                          key={milestone.id}
                          title={`${milestone.title}${complete ? ' — completed' : ''}`}
                          className="h-2 w-2 rounded-full transition"
                          style={{
                            background: complete
                              ? milestone.accent
                              : 'var(--line)',
                            boxShadow: complete
                              ? `0 0 8px color-mix(in srgb, ${milestone.accent} 55%, transparent)`
                              : undefined,
                          }}
                        />
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                {next ? (
                  <>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                      Next up
                    </p>
                    <div className="mt-2 flex items-start gap-3">
                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: `color-mix(in srgb, ${next.milestone.accent} 40%, var(--line))`,
                          color: next.milestone.accent,
                          background: `color-mix(in srgb, ${next.milestone.accent} 10%, transparent)`,
                        }}
                      >
                        <MilestoneIcon
                          icon={next.milestone.icon}
                          className="h-5 w-5"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-fg">
                          {next.topic.title}
                        </p>
                        <p className="truncate text-xs text-muted">
                          Milestone {next.milestone.order}: {next.milestone.title}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-bg-soft px-2 py-1 text-[10px] font-medium text-muted">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {formatHours(next.topic.hours)}
                      </span>
                    </div>
                    <div className="mt-3">
                      <ProgressBar
                        value={overall.percent}
                        height={5}
                        label="Overall completion"
                      />
                    </div>
                    <Link
                      to={`/milestone/${next.milestone.slug}#${next.topic.id}`}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90"
                    >
                      Continue Learning
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <div className="text-center">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-500">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-2 font-display text-base font-semibold text-fg">
                      Every milestone is complete
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Keep your skills sharp with portfolio projects.
                    </p>
                    <Link
                      to="/projects"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-soft px-3 py-1.5 text-xs font-semibold text-fg transition hover:border-accent/40 hover:text-accent"
                    >
                      Explore projects
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-surface/60 p-4"
              >
                <Icon className={`h-4 w-4 ${stat.accent}`} aria-hidden="true" />
                <p className="mt-2 font-display text-xl font-bold text-fg sm:text-2xl">
                  {stat.value}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-muted/80">{stat.hint}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
