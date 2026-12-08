import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { milestones } from '../../data/curriculum'
import { useStore } from '../../lib/store'
import {
  formatHours,
  getMilestoneProgress,
  isMilestoneComplete,
  isMilestoneStarted,
  levelRange,
  milestoneHours,
} from '../../lib/selectors'
import { MilestoneIcon } from '../ui/MilestoneIcon'
import { ProgressBar } from '../ui/ProgressBar'

export function RoadmapGrid() {
  const { completed } = useStore()

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {milestones.map((milestone) => {
        const progress = getMilestoneProgress(milestone, completed)
        const done = isMilestoneComplete(milestone, completed)
        const started = isMilestoneStarted(milestone, completed)
        const levels = levelRange(milestone)
        return (
          <Link
            key={milestone.id}
            to={`/milestone/${milestone.slug}`}
            className="group flex flex-col rounded-2xl border border-line bg-surface/70 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2/60"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border"
                style={{
                  borderColor: `color-mix(in srgb, ${milestone.accent} 40%, var(--line))`,
                  color: milestone.accent,
                  background: `color-mix(in srgb, ${milestone.accent} 10%, transparent)`,
                }}
              >
                <MilestoneIcon icon={milestone.icon} className="h-5 w-5" />
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                  done
                    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300'
                    : started
                      ? 'border-amber-400/30 bg-amber-400/10 text-amber-600 dark:text-amber-300'
                      : 'border-line bg-bg-soft text-muted'
                }`}
              >
                {done ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" /> Complete
                  </>
                ) : started ? (
                  'In progress'
                ) : (
                  'Not started'
                )}
              </span>
            </div>

            <p
              className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em]"
              style={{ color: milestone.accent }}
            >
              Milestone {String(milestone.order).padStart(2, '0')}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-fg">
              {milestone.title}
            </h3>
            <p className="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
              {milestone.tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
              <span>{milestone.topics.length} topics</span>
              <span aria-hidden="true">·</span>
              <span>{formatHours(milestoneHours(milestone))}</span>
              <span aria-hidden="true">·</span>
              <span>
                {levels.startsAt === levels.endsAt
                  ? levels.startsAt
                  : `${levels.startsAt} → ${levels.endsAt}`}
              </span>
            </div>

            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="text-muted">
                  {progress.done}/{progress.total} complete
                </span>
                <span className="font-semibold text-fg">{progress.percent}%</span>
              </div>
              <ProgressBar
                value={progress.percent}
                accent={milestone.accent}
                height={5}
                label={`${milestone.title} progress`}
              />
            </div>

            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-fg/80 transition group-hover:text-accent">
              Open milestone
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        )
      })}
    </div>
  )
}
