import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, MapPin, Trophy } from 'lucide-react'
import { useStore } from '../../lib/store'
import {
  formatHours,
  getMilestoneProgress,
  getOverallProgress,
  levelRange,
  milestoneHours,
} from '../../lib/selectors'
import { MilestoneIcon } from '../ui/MilestoneIcon'
import { ProgressBar } from '../ui/ProgressBar'
import { ProgressRing } from '../ui/ProgressRing'
import { ROAD, roadNodes, roadPath } from './roadLayout'

const pctX = (x: number) => `${(x / ROAD.width) * 100}%`
const pctY = (y: number) => `${(y / ROAD.height) * 100}%`

const specks = [
  [90, 120],
  [1110, 200],
  [150, 620],
  [1050, 760],
  [70, 1180],
  [1140, 1320],
  [120, 1750],
  [1090, 1840],
  [60, 2280],
  [1120, 2400],
  [200, 2680],
  [1010, 2660],
] as const

export function RoadmapDesktop() {
  const { completed } = useStore()
  const overall = getOverallProgress(completed)
  const pathRef = useRef<SVGPathElement>(null)
  const [pathLength, setPathLength] = useState(0)

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [])

  const progressOffset =
    pathLength === 0 ? pathLength : pathLength - (overall.percent / 100) * pathLength

  return (
    <div
      className="relative w-full overflow-hidden rounded-3xl border border-line bg-bg-soft/40"
      style={{ height: ROAD.height }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle, color-mix(in srgb, var(--muted) 28%, transparent) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox={`0 0 ${ROAD.width} ${ROAD.height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="road-progress" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="45%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        {specks.map(([x, y], index) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={index % 3 === 0 ? 3 : 2}
            fill="var(--muted)"
            opacity={0.22}
          />
        ))}

        <path
          d={roadPath}
          fill="none"
          stroke="var(--line)"
          strokeWidth={34}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={roadPath}
          fill="none"
          stroke="var(--surface-2)"
          strokeWidth={26}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          ref={pathRef}
          d={roadPath}
          fill="none"
          stroke="url(#road-progress)"
          strokeWidth={26}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{
            strokeDasharray: pathLength || undefined,
            strokeDashoffset: pathLength ? progressOffset : undefined,
            transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: overall.percent === 0 ? 0 : 0.92,
            filter:
              overall.percent > 0
                ? 'drop-shadow(0 0 7px color-mix(in srgb, #22d3ee 45%, transparent))'
                : undefined,
          }}
        />
        <path
          d={roadPath}
          fill="none"
          stroke="color-mix(in srgb, var(--muted) 55%, transparent)"
          strokeWidth={2}
          strokeDasharray="10 16"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="animate-road-dash"
        />

        {roadNodes.map((node) => {
          const progress = getMilestoneProgress(node.milestone, completed)
          const done = progress.percent === 100
          const above = node.side === 'above'
          const start = above ? node.y - ROAD.cardOffset : node.y + ROAD.nodeCircle / 2
          const end = above ? node.y - ROAD.nodeCircle / 2 : node.y + ROAD.cardOffset
          return (
            <line
              key={`connector-${node.milestone.id}`}
              x1={node.x}
              y1={start}
              x2={node.x}
              y2={end}
              stroke={node.milestone.accent}
              strokeWidth={2}
              strokeDasharray="4 5"
              opacity={done ? 0.85 : 0.45}
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
      </svg>

      <div className="absolute inset-0">
        {roadNodes.map((node) => {
          const progress = getMilestoneProgress(node.milestone, completed)
          const done = progress.percent === 100
          const accent = node.milestone.accent
          return (
            <div
              key={`node-${node.milestone.id}`}
              className="absolute"
              style={{ left: pctX(node.x), top: pctY(node.y) }}
            >
              <div
                className="relative -translate-x-1/2 -translate-y-1/2"
                style={{ width: ROAD.nodeRing, height: ROAD.nodeRing }}
              >
                <ProgressRing
                  value={progress.percent}
                  size={ROAD.nodeRing}
                  stroke={3}
                  accent={accent}
                  className="absolute inset-0"
                />
                <Link
                  to={`/milestone/${node.milestone.slug}`}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="absolute left-1/2 top-1/2 flex h-[70px] w-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-bg-soft transition duration-300 hover:scale-105"
                  style={{
                    borderColor: `color-mix(in srgb, ${accent} 55%, var(--line))`,
                    boxShadow: done
                      ? `0 0 26px color-mix(in srgb, ${accent} 42%, transparent)`
                      : `0 0 16px color-mix(in srgb, ${accent} 22%, transparent)`,
                  }}
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle at 32% 24%, color-mix(in srgb, ${accent} 26%, transparent), transparent 72%)`,
                    }}
                  />
                  <span className="relative" style={{ color: accent }}>
                    <MilestoneIcon icon={node.milestone.icon} className="h-7 w-7" />
                  </span>
                  <span
                    className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-bg-soft text-[10px] font-bold"
                    style={{ color: done ? accent : 'var(--muted)' }}
                  >
                    {done ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      node.milestone.order
                    )}
                  </span>
                </Link>
              </div>
            </div>
          )
        })}

        {roadNodes.map((node) => {
          const progress = getMilestoneProgress(node.milestone, completed)
          const done = progress.percent === 100
          const above = node.side === 'above'
          const levels = levelRange(node.milestone)
          const top = above
            ? `calc(${pctY(node.y)} - ${ROAD.cardOffset + ROAD.cardHeight}px)`
            : `calc(${pctY(node.y)} + ${ROAD.cardOffset}px)`
          return (
            <div
              key={`card-${node.milestone.id}`}
              className="absolute"
              style={{
                left: pctX(node.x),
                top,
                width: ROAD.cardWidth,
                transform: 'translateX(-50%)',
              }}
            >
              <Link
                to={`/milestone/${node.milestone.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-line bg-surface/95 p-3 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-surface-2/95"
                style={{ height: ROAD.cardHeight }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: node.milestone.accent }}
                  >
                    Milestone {String(node.milestone.order).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-muted">
                    {done ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        Complete
                      </>
                    ) : (
                      `${progress.done}/${progress.total}`
                    )}
                  </span>
                </div>
                <h3 className="mt-1.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-fg transition group-hover:text-accent">
                  {node.milestone.title}
                </h3>
                <div className="absolute inset-x-3 bottom-3">
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-muted">
                    <span className="truncate">
                      {node.milestone.topics.length} topics ·{' '}
                      {formatHours(milestoneHours(node.milestone))}
                    </span>
                    <span className="shrink-0 font-semibold text-fg">
                      {progress.percent}%
                    </span>
                  </div>
                  <ProgressBar
                    value={progress.percent}
                    accent={node.milestone.accent}
                    height={4}
                    label={`${node.milestone.title} progress`}
                  />
                </div>
                <span className="sr-only">
                  {levels.startsAt} to {levels.endsAt}. {progress.done} of{' '}
                  {progress.total} topics completed.
                </span>
              </Link>
            </div>
          )
        })}

        <div
          className="absolute -translate-x-1/2 -translate-y-full"
          style={{
            left: pctX(ROAD.left),
            top: `calc(${pctY(ROAD.top)} - 62px)`,
          }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            Start here
          </span>
        </div>

        <div
          className="absolute -translate-x-1/2"
          style={{
            left: pctX(ROAD.left),
            top: `calc(${pctY(ROAD.top + 5 * ROAD.rowHeight)} + 62px)`,
          }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-pink-600 dark:text-pink-300">
            <Trophy className="h-3 w-3" aria-hidden="true" />
            Destination
          </span>
        </div>
      </div>
    </div>
  )
}
