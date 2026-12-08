import { Check, ChevronDown, CircleDot, Clock, Target } from 'lucide-react'
import type { Milestone, Topic } from '../../types'
import { formatHours } from '../../lib/selectors'
import { useStore } from '../../lib/store'
import { LevelBadge } from '../ui/LevelBadge'
import { ResourceLink } from '../resources/ResourceLink'

export function TopicAccordion({
  topic,
  milestone,
  previousTopic,
  open,
  onToggle,
}: {
  topic: Topic
  milestone: Milestone
  previousTopic?: Topic
  open: boolean
  onToggle: () => void
}) {
  const { completed, toggleTopic } = useStore()
  const done = completed.has(topic.id)
  const resources = topic.resources ?? milestone.resources
  const prerequisites = topic.prerequisites
    ? topic.prerequisites
    : previousTopic
      ? [
          `Complete “${previousTopic.title}” first`,
          'Finish any earlier milestones you skipped',
        ]
      : ['Bring the skills from earlier milestones in the roadmap']

  const panelId = `${topic.id}-panel`
  const buttonId = `${topic.id}-toggle`

  return (
    <div
      id={topic.id}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-surface/60 transition ${
        open ? 'border-accent/40' : 'border-line'
      }`}
    >
      <div className="flex items-stretch">
        <div className="flex items-center pl-3 sm:pl-4">
          <button
            type="button"
            role="checkbox"
            aria-checked={done}
            aria-label={
              done
                ? `Mark ${topic.title} as not complete`
                : `Mark ${topic.title} as complete`
            }
            onClick={() => toggleTopic(topic.id)}
            className={`flex h-6 w-6 items-center justify-center rounded-md border transition ${
              done
                ? 'border-emerald-400/60 bg-emerald-400/20 text-emerald-600 dark:text-emerald-300'
                : 'border-line bg-bg-soft text-transparent hover:border-accent/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          id={buttonId}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3.5 text-left sm:px-4"
        >
          <span className="min-w-0 flex-1">
            <span
              className={`block text-sm font-semibold leading-snug ${
                done ? 'text-muted line-through decoration-line' : 'text-fg'
              }`}
            >
              {topic.title}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted">
              <LevelBadge level={topic.level} />
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {formatHours(topic.hours)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{topic.subtopics.length} subtopics</span>
              {done ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-300">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Completed
                  </span>
                </>
              ) : null}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-line px-3 pb-4 pt-4 sm:px-5">
            <p className="text-sm leading-relaxed text-muted">{topic.summary}</p>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  Prerequisites
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {prerequisites.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-muted"
                    >
                      <CircleDot
                        className="mt-0.5 h-3 w-3 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  What you will learn
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {topic.subtopics.map((subtopic) => (
                    <li
                      key={subtopic}
                      className="flex items-start gap-2 text-xs text-muted"
                    >
                      <Check
                        className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                      {subtopic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="mt-4 rounded-xl border border-dashed p-3.5"
              style={{
                borderColor: `color-mix(in srgb, ${milestone.accent} 35%, var(--line))`,
                background: `color-mix(in srgb, ${milestone.accent} 6%, transparent)`,
              }}
            >
              <h4
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: milestone.accent }}
              >
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                Practice / mini-project
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-fg/90">
                {topic.practice}
              </p>
            </div>

            <div className="mt-4">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                Learning resources
              </h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {resources.map((resource) => (
                  <ResourceLink key={resource.href} resource={resource} />
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col items-start gap-2 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                Estimated study time:{' '}
                <span className="font-semibold text-fg">
                  {formatHours(topic.hours)}
                </span>
              </p>
              <button
                type="button"
                onClick={() => toggleTopic(topic.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  done
                    ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300'
                    : 'border-line bg-bg-soft text-fg hover:border-accent/40 hover:text-accent'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {done ? 'Completed — undo' : 'Mark as complete'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
