import { milestones } from '../../data/curriculum'
import type { Milestone } from '../../types'

export const ROAD = {
  width: 1200,
  height: 2760,
  top: 250,
  bottom: 250,
  rowHeight: 452,
  left: 320,
  right: 880,
  cardWidth: 284,
  cardHeight: 122,
  cardOffset: 80,
  nodeRing: 92,
  nodeCircle: 70,
  rows: 6,
} as const

export interface RoadNode {
  milestone: Milestone
  index: number
  x: number
  y: number
  side: 'above' | 'below'
}

export const roadNodes: RoadNode[] = milestones.map((milestone, index) => {
  const row = Math.floor(index / 2)
  const column = index % 2
  const startsLeft = row % 2 === 0
  const onLeft = column === 0 ? startsLeft : !startsLeft
  return {
    milestone,
    index,
    x: onLeft ? ROAD.left : ROAD.right,
    y: ROAD.top + row * ROAD.rowHeight,
    side: index % 2 === 0 ? 'below' : 'above',
  }
})

export function buildRoadPath(): string {
  let d = `M ${ROAD.left} ${ROAD.top}`
  for (let row = 0; row < ROAD.rows; row += 1) {
    const y = ROAD.top + row * ROAD.rowHeight
    const startX = row % 2 === 0 ? ROAD.left : ROAD.right
    const endX = row % 2 === 0 ? ROAD.right : ROAD.left
    const direction = endX > startX ? 1 : -1
    d += ` C ${startX + direction * 170} ${y - 34}, ${endX - direction * 170} ${y + 34}, ${endX} ${y}`
    if (row < ROAD.rows - 1) {
      const outward = endX === ROAD.right ? 150 : -150
      d += ` C ${endX + outward} ${y + ROAD.rowHeight * 0.34}, ${endX + outward} ${
        y + ROAD.rowHeight * 0.66
      }, ${endX} ${y + ROAD.rowHeight}`
    }
  }
  return d
}

export const roadPath = buildRoadPath()

export const MOBILE = {
  railWidth: 84,
  rowHeight: 190,
  nodeX: [30, 54] as const,
  circle: 44,
  ring: 58,
  cardLeft: 90,
}

export interface MobileNode {
  milestone: Milestone
  index: number
  x: number
  y: number
}

export const mobileNodes: MobileNode[] = milestones.map((milestone, index) => ({
  milestone,
  index,
  x: MOBILE.nodeX[index % 2],
  y: MOBILE.rowHeight / 2 + index * MOBILE.rowHeight,
}))

export function buildMobilePath(): string {
  if (mobileNodes.length === 0) return ''
  let d = `M ${mobileNodes[0].x} ${mobileNodes[0].y}`
  for (let index = 1; index < mobileNodes.length; index += 1) {
    const previous = mobileNodes[index - 1]
    const current = mobileNodes[index]
    const midY = (previous.y + current.y) / 2
    d += ` C ${previous.x} ${midY}, ${current.x} ${midY}, ${current.x} ${current.y}`
  }
  return d
}

export const mobilePath = buildMobilePath()

export const mobileMapHeight = MOBILE.rowHeight * milestones.length
