import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, LayoutGrid, Map } from 'lucide-react'
import { useStore } from '../../lib/store'
import { getNextTopic, getOverallProgress } from '../../lib/selectors'
import { ProgressBar } from '../ui/ProgressBar'
import { SectionHeading } from '../ui/SectionHeading'
import { RoadmapDesktop } from './RoadmapDesktop'
import { RoadmapGrid } from './RoadmapGrid'
import { RoadmapMobile } from './RoadmapMobile'

type View = 'journey' | 'grid'

export function Roadmap() {
  const [view, setView] = useState<View>('journey')
  const { completed } = useStore()
  const overall = getOverallProgress(completed)
  const next = getNextTopic(completed)

  return (
    <section id="roadmap" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The journey"
          title="Twelve milestones, one winding road"
          description="Follow the road from your first Python script to a production data platform. Click any stop to open its learning path, mark topics complete and watch the road light up behind you."
          action={
            <div
              className="inline-flex rounded-xl border border-line bg-surface/60 p-1"
              role="group"
              aria-label="Roadmap view"
            >
              <button
                type="button"
                onClick={() => setView('journey')}
                aria-pressed={view === 'journey'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  view === 'journey'
                    ? 'bg-surface-2 text-fg shadow-sm'
                    : 'text-muted hover:text-fg'
                }`}
              >
                <Map className="h-3.5 w-3.5" aria-hidden="true" />
                Journey
              </button>
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-pressed={view === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  view === 'grid'
                    ? 'bg-surface-2 text-fg shadow-sm'
                    : 'text-muted hover:text-fg'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Overview
              </button>
            </div>
          }
        />

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface/60 p-4 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-fg">
              {overall.percent}%
            </span>
            <span className="text-xs text-muted">roadmap complete</span>
          </div>
          <ProgressBar
            value={overall.percent}
            accent="var(--accent)"
            height={8}
            className="flex-1"
            label="Overall roadmap progress"
          />
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-muted">
              {overall.done} of {overall.total} topics
            </span>
            {next ? (
              <Link
                to={`/milestone/${next.milestone.slug}#${next.topic.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg-soft px-3 py-1.5 text-xs font-semibold text-fg transition hover:border-accent/40 hover:text-accent"
              >
                Continue
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg-soft px-3 py-1.5 text-xs font-semibold text-fg transition hover:border-accent/40 hover:text-accent"
              >
                Browse projects
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-8">
          {view === 'journey' ? (
            <>
              <div className="hidden lg:block">
                <RoadmapDesktop />
              </div>
              <div className="lg:hidden">
                <RoadmapMobile />
              </div>
            </>
          ) : (
            <RoadmapGrid />
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Completed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            In progress
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-line" aria-hidden="true" />
            Not started
          </span>
          <span className="ml-auto hidden sm:inline">
            Progress saves automatically in this browser.
          </span>
        </div>
      </div>
    </section>
  )
}
