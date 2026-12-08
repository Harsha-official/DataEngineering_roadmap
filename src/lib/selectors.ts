import { milestones, totalTopics } from '../data/curriculum'
import type { Milestone, Topic } from '../types'

export interface ProgressSummary {
  done: number
  total: number
  percent: number
}

export function getMilestoneProgress(
  milestone: Milestone,
  completed: Set<string>,
): ProgressSummary {
  const total = milestone.topics.length
  const done = milestone.topics.filter((topic) => completed.has(topic.id)).length
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) }
}

export function getOverallProgress(completed: Set<string>): ProgressSummary {
  const done = milestones.reduce(
    (sum, milestone) =>
      sum + milestone.topics.filter((topic) => completed.has(topic.id)).length,
    0,
  )
  return {
    done,
    total: totalTopics,
    percent: totalTopics === 0 ? 0 : Math.round((done / totalTopics) * 100),
  }
}

export function isMilestoneComplete(
  milestone: Milestone,
  completed: Set<string>,
): boolean {
  return milestone.topics.every((topic) => completed.has(topic.id))
}

export function isMilestoneStarted(
  milestone: Milestone,
  completed: Set<string>,
): boolean {
  return milestone.topics.some((topic) => completed.has(topic.id))
}

export function getNextTopic(
  completed: Set<string>,
): { milestone: Milestone; topic: Topic } | null {
  for (const milestone of milestones) {
    const topic = milestone.topics.find((item) => !completed.has(item.id))
    if (topic) return { milestone, topic }
  }
  return null
}

export function getNextTopicInMilestone(
  milestone: Milestone,
  completed: Set<string>,
): Topic | null {
  return milestone.topics.find((topic) => !completed.has(topic.id)) ?? null
}

export function milestoneHours(milestone: Milestone): number {
  return milestone.topics.reduce((sum, topic) => sum + topic.hours, 0)
}

export function formatHours(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)} min`
  if (Number.isInteger(hours)) return `${hours} h`
  return `${hours.toFixed(1)} h`
}

export function arePrerequisitesMet(
  milestone: Milestone,
  completed: Set<string>,
): boolean {
  return milestone.prerequisites.every((id) => {
    const prerequisite = milestones.find((item) => item.id === id)
    return prerequisite ? isMilestoneComplete(prerequisite, completed) : true
  })
}

export function levelRange(milestone: Milestone): {
  startsAt: 'Beginner' | 'Intermediate' | 'Advanced'
  endsAt: 'Beginner' | 'Intermediate' | 'Advanced'
} {
  const order = ['Beginner', 'Intermediate', 'Advanced'] as const
  const levels = milestone.topics.map((topic) => topic.level)
  const indices = levels.map((level) => order.indexOf(level))
  return {
    startsAt: order[Math.min(...indices)],
    endsAt: order[Math.max(...indices)],
  }
}
