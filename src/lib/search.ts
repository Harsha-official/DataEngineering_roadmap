import { milestones } from '../data/curriculum'
import { glossary } from '../data/glossary'
import { projects } from '../data/projects'
import { resources } from '../data/resources'

export type SearchType =
  | 'Milestone'
  | 'Topic'
  | 'Project'
  | 'Resource'
  | 'Glossary'

export interface SearchItem {
  id: string
  title: string
  subtitle: string
  href: string
  type: SearchType
  keywords: string
}

function buildIndex(): SearchItem[] {
  const items: SearchItem[] = []

  for (const milestone of milestones) {
    items.push({
      id: `milestone-${milestone.id}`,
      title: milestone.title,
      subtitle: `Milestone ${milestone.order} · ${milestone.topics.length} topics`,
      href: `/milestone/${milestone.slug}`,
      type: 'Milestone',
      keywords: [
        milestone.title,
        milestone.tagline,
        milestone.technologies.join(' '),
      ]
        .join(' ')
        .toLowerCase(),
    })

    for (const topic of milestone.topics) {
      items.push({
        id: `topic-${topic.id}`,
        title: topic.title,
        subtitle: `${milestone.title} · ${topic.level}`,
        href: `/milestone/${milestone.slug}#${topic.id}`,
        type: 'Topic',
        keywords: [
          topic.title,
          topic.summary,
          topic.subtopics.join(' '),
          milestone.title,
        ]
          .join(' ')
          .toLowerCase(),
      })
    }
  }

  for (const project of projects) {
    items.push({
      id: `project-${project.id}`,
      title: project.title,
      subtitle: `${project.level} project`,
      href: `/projects#project-${project.id}`,
      type: 'Project',
      keywords: [
        project.title,
        project.summary,
        project.tech.join(' '),
        project.skills.join(' '),
      ]
        .join(' ')
        .toLowerCase(),
    })
  }

  for (const resource of resources) {
    items.push({
      id: `resource-${resource.href}`,
      title: resource.title,
      subtitle: `${resource.category} · ${resource.provider}`,
      href: `/resources?q=${encodeURIComponent(resource.title)}`,
      type: 'Resource',
      keywords: [
        resource.title,
        resource.description,
        resource.tags.join(' '),
        resource.provider,
      ]
        .join(' ')
        .toLowerCase(),
    })
  }

  for (const term of glossary) {
    items.push({
      id: `glossary-${term.term}`,
      title: term.term,
      subtitle: `${term.category} · Glossary`,
      href: `/glossary?q=${encodeURIComponent(term.term)}`,
      type: 'Glossary',
      keywords: `${term.term} ${term.definition}`.toLowerCase(),
    })
  }

  return items
}

export const searchIndex = buildIndex()

export function runSearch(query: string, limit = 24): SearchItem[] {
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return []

  const terms = trimmed.split(/\s+/).filter(Boolean)

  const scored = searchIndex
    .map((item) => {
      const haystack = `${item.title.toLowerCase()} ${item.keywords}`
      if (!terms.every((term) => haystack.includes(term))) return null
      const title = item.title.toLowerCase()
      let score = 0
      if (title === trimmed) score += 100
      else if (title.startsWith(trimmed)) score += 60
      else if (title.includes(trimmed)) score += 40
      score += terms.filter((term) => title.includes(term)).length * 10
      if (item.type === 'Milestone') score += 8
      if (item.type === 'Topic') score += 4
      return { item, score }
    })
    .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((entry) => entry.item)
}
