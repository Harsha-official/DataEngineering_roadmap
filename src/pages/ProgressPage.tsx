import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Clock,
  Flame,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react'
import { milestones, totalHours, totalTopics } from '../data/curriculum'
import {
  formatHours,
  getMilestoneProgress,
  getNextTopic,
  getOverallProgress,
  isMilestoneComplete,
  isMilestoneStarted,
} from '../lib/selectors'
import { useStore } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import { MilestoneIcon } from '../components/ui/MilestoneIcon'
import { Modal } from '../components/ui/Modal'
import { ProgressBar } from '../components/ui/ProgressBar'
import { ProgressRing } from '../components/ui/ProgressRing'

export function ProgressPage() {
  usePageTitle('Your Progress')
  const { completed, completedCount, bookmarks, streak, resetProgress } =
    useStore()
  const [confirmReset, setConfirmReset] = useState(false)

  const overall = getOverallProgress(completed)
  const next = getNextTopic(completed)

  const completedHours = useMemo(
    () =>
      milestones.reduce(
        (sum, milestone) =>
          sum +
          milestone.topics
            .filter((topic) => completed.has(topic.id))
            .reduce((topicSum, topic) => topicSum + topic.hours, 0),
        0,
      ),
    [completed],
  )

  const completedMilestones = milestones.filter((milestone) =>
    isMilestoneComplete(milestone, completed),
  ).length

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
          Your progress
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-fg sm:text-4xl">
          Track the journey, one topic at a time
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Everything here is stored locally in your browser — no account, no
          tracking. Check topics off on any milestone to update these numbers.
        </p>
      </header>

      <div className="mt-7 grid gap-5 lg:grid-cols-[320px_1fr] lg:items-start">
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface/60 p-5 text-center">
            <ProgressRing value={overall.percent} size={168} stroke={12}>
              <span className="font-display text-4xl font-bold text-fg">
                {overall.percent}%
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                complete
              </span>
            </ProgressRing>
            <p className="mt-4 text-sm font-semibold text-fg">
              {overall.done} of {overall.total} topics finished
            </p>
            <p className="mt-0.5 text-xs text-muted">
              {completedMilestones} of {milestones.length} milestones completed
            </p>

            {next ? (
              <Link
                to={`/milestone/${next.milestone.slug}#${next.topic.id}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-fg px-4 py-2.5 text-xs font-semibold text-bg transition hover:opacity-90"
              >
                {overall.done === 0 ? 'Start learning' : 'Continue learning'}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/projects"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-fg px-4 py-2.5 text-xs font-semibold text-bg transition hover:opacity-90"
              >
                Roadmap complete — build a project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-line bg-surface/60 p-3.5">
              <Trophy className="h-4 w-4 text-violet-500 dark:text-violet-300" aria-hidden="true" />
              <p className="mt-1.5 font-display text-lg font-bold text-fg">
                {completedMilestones}
              </p>
              <p className="text-[11px] text-muted">Milestones complete</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface/60 p-3.5">
              <Flame className="h-4 w-4 text-orange-500 dark:text-orange-300" aria-hidden="true" />
              <p className="mt-1.5 font-display text-lg font-bold text-fg">
                {streak}
              </p>
              <p className="text-[11px] text-muted">
                Day{streak === 1 ? '' : 's'} streak
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface/60 p-3.5">
              <Clock className="h-4 w-4 text-emerald-500 dark:text-emerald-300" aria-hidden="true" />
              <p className="mt-1.5 font-display text-lg font-bold text-fg">
                {formatHours(completedHours)}
              </p>
              <p className="text-[11px] text-muted">
                of {formatHours(totalHours)} studied
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface/60 p-3.5">
              <Bookmark className="h-4 w-4 text-amber-500 dark:text-amber-300" aria-hidden="true" />
              <p className="mt-1.5 font-display text-lg font-bold text-fg">
                {bookmarks.size}
              </p>
              <p className="text-[11px] text-muted">Bookmarked resources</p>
            </div>
          </div>

          {next ? (
            <div className="rounded-2xl border border-line bg-surface/60 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                Next up
              </p>
              <p className="mt-1.5 text-sm font-semibold text-fg">
                {next.topic.title}
              </p>
              <Link
                to={`/milestone/${next.milestone.slug}`}
                className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted transition hover:text-accent"
              >
                {next.milestone.title}
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          ) : null}

          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <p className="text-xs leading-relaxed text-muted">
              Completed topics:{' '}
              <span className="font-semibold text-fg">{completedCount}</span> /{' '}
              {totalTopics}. Bookmark count includes resources from milestones
              and the library.
            </p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-400/5 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-400/10 dark:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all progress
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface/60">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5">
            <h2 className="font-display text-lg font-bold text-fg">
              Milestone breakdown
            </h2>
            <span className="text-xs text-muted">
              {overall.percent}% overall
            </span>
          </div>
          <div className="divide-y divide-line">
            {milestones.map((milestone) => {
              const progress = getMilestoneProgress(milestone, completed)
              const complete = isMilestoneComplete(milestone, completed)
              const started = isMilestoneStarted(milestone, completed)
              return (
                <Link
                  key={milestone.id}
                  to={`/milestone/${milestone.slug}`}
                  className="group flex items-center gap-3 px-4 py-3.5 transition hover:bg-surface-2/40"
                >
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-bg-soft"
                    style={{ color: milestone.accent }}
                  >
                    <MilestoneIcon
                      icon={milestone.icon}
                      className="h-4 w-4"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-fg group-hover:text-accent">
                        {milestone.title}
                      </p>
                      <span className="shrink-0 text-xs font-semibold text-muted">
                        {progress.percent}%
                      </span>
                    </div>
                    <ProgressBar
                      value={progress.percent}
                      accent={milestone.accent}
                      height={4}
                      className="mt-1.5"
                      label={`${milestone.title} progress`}
                    />
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="text-[11px] text-muted">
                        {progress.done}/{progress.total} topics
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide ${
                          complete
                            ? 'text-emerald-600 dark:text-emerald-300'
                            : started
                              ? 'text-amber-600 dark:text-amber-300'
                              : 'text-muted'
                        }`}
                      >
                        {complete ? (
                          <Check className="h-3 w-3" aria-hidden="true" />
                        ) : null}
                        {complete
                          ? 'Complete'
                          : started
                            ? 'In progress'
                            : 'Not started'}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset all progress?"
        description="This clears every completed topic and your streak data. Bookmarks and theme are kept."
        labelledBy="reset-progress-title"
        footer={
          <>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-line bg-surface/60 px-3.5 py-2 text-xs font-semibold text-fg transition hover:border-accent/40"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetProgress()
                setConfirmReset(false)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset progress
            </button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-muted">
          You have completed{' '}
          <span className="font-semibold text-fg">{overall.done}</span> of{' '}
          {overall.total} topics ({overall.percent}%). This action cannot be
          undone.
        </p>
      </Modal>
    </div>
  )
}
