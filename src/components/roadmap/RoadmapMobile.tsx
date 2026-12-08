import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import { useStore } from '../../lib/store'
import {
  formatHours,
  getMilestoneProgress,
  getOverallProgress,
  milestoneHours,
} from '../../lib/selectors'
import { MilestoneIcon } from '../ui/MilestoneIcon'
import { ProgressBar } from '../ui/ProgressBar'
import { ProgressRing } from '../ui/ProgressRing'
import { MOBILE, mobileMapHeight, mobileNodes, mobilePath } from './roadLayout'

export function RoadmapMobile() {
  const { completed } = useStore()
  const overall = getOverallProgress(completed)
  const pathRef = useRef<SVGPathElement>(null)
  const [pathLength, setPathLength] = useState(0)

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [])

  const offset =
    pathLength === 0 ? pathLength : pathLength - (overall.percent / 100) * pathLength

  return (
    <div className="relative w-full" style={{ height: mobileMapHeight }}>
      <svg
        width={MOBILE.railWidth}
        height={mobileMapHeight}
        viewBox={`0 0 ${MOBILE.railWidth} ${mobileMapHeight}`}
        className="absolute left-0 top-0"
        aria-hidden="true"
      >
        <path
          d={mobilePath}
          fill="none"
          stroke="var(--line)"
          strokeWidth={22}
          strokeLinecap="round"
        />
        <path
          d={mobilePath}
          fill="none"
          stroke="var(--surface-2)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          ref={pathRef}
          d={mobilePath}
          fill="none"
          stroke="url(#road-progress-mobile)"
          strokeWidth={16}
          strokeLinecap="round"
          style={{
            strokeDasharray: pathLength || undefined,
            strokeDashoffset: pathLength ? offset : undefined,
            transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: overall.percent === 0 ? 0 : 0.9,
          }}
        />
        <defs>
          <linearGradient id="road-progress-mobile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path
          d={mobilePath}
          fill="none"
          stroke="color-mix(in srgb, var(--muted) 55%, transparent)"
          strokeWidth={1.5}
          strokeDasharray="6 10"
          strokeLinecap="round"
        />
        {mobileNodes.map((node) => (
          <line
            key={`connector-${node.milestone.id}`}
            x1={node.x + MOBILE.ring / 2 - 4}
            y1={node.y}
            x2={MOBILE.cardLeft - 6}
            y2={node.y}
            stroke={node.milestone.accent}
            strokeWidth={1.5}
            strokeDasharray="3 4"
            opacity={0.45}
          />
        ))}
      </svg>

      {mobileNodes.map((node) => {
        const progress = getMilestoneProgress(node.milestone, completed)
        const done = progress.percent === 100
        const accent = node.milestone.accent
        const rowTop = node.index * MOBILE.rowHeight
        return (
          <div key={node.milestone.id}>
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: node.x,
                top: node.y,
                width: MOBILE.ring,
                height: MOBILE.ring,
              }}
            >
              <ProgressRing
                value={progress.percent}
                size={MOBILE.ring}
                stroke={2.5}
                accent={accent}
                className="absolute inset-0"
              />
              <Link
                to={`/milestone/${node.milestone.slug}`}
                aria-hidden="true"
                tabIndex={-1}
                className="absolute left-1/2 top-1/2 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-bg-soft"
                style={{
                  borderColor: `color-mix(in srgb, ${accent} 55%, var(--line))`,
                  boxShadow: `0 0 14px color-mix(in srgb, ${accent} 30%, transparent)`,
                }}
              >
                <span className="relative" style={{ color: accent }}>
                  <MilestoneIcon icon={node.milestone.icon} className="h-5 w-5" />
                </span>
              </Link>
            </div>

            <Link
              to={`/milestone/${node.milestone.slug}`}
              className="group absolute right-0 flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface/90 p-3 shadow-lg shadow-black/5 transition hover:border-accent/40"
              style={{
                left: MOBILE.cardLeft,
                top: rowTop + 20,
                height: MOBILE.rowHeight - 36,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[9px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: accent }}
                  >
                    Milestone {String(node.milestone.order).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-medium text-muted">
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-emerald-500">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Done
                      </span>
                    ) : (
                      `${progress.done}/${progress.total}`
                    )}
                  </span>
                </div>
                <h3 className="mt-1 line-clamp-2 font-display text-sm font-semibold leading-snug text-fg">
                  {node.milestone.title}
                </h3>
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between gap-2 text-[10px] text-muted">
                  <span className="truncate">
                    {node.milestone.topics.length} topics ·{' '}
                    {formatHours(milestoneHours(node.milestone))}
                  </span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 opacity-60"
                    aria-hidden="true"
                  />
                </div>
                <ProgressBar
                  value={progress.percent}
                  accent={accent}
                  height={3}
                  label={`${node.milestone.title} progress`}
                />
              </div>
            </Link>
          </div>
        )
      })}
    </div>
  )
}
