export type Level = 'Beginner' | 'Intermediate' | 'Advanced'

export type ResourceKind =
  | 'docs'
  | 'video'
  | 'course'
  | 'practice'
  | 'repo'
  | 'book'

export interface Resource {
  title: string
  href: string
  kind: ResourceKind
  provider?: string
  description?: string
}

export type MilestoneIconKey =
  | 'python'
  | 'sql'
  | 'tools'
  | 'fundamentals'
  | 'aws'
  | 'spark'
  | 'airflow'
  | 'kafka'
  | 'databricks'
  | 'snowflake'
  | 'dbt'
  | 'production'

export interface Topic {
  id: string
  title: string
  level: Level
  summary: string
  subtopics: string[]
  hours: number
  prerequisites?: string[]
  practice: string
  resources?: Resource[]
}

export interface Milestone {
  id: string
  slug: string
  order: number
  title: string
  tagline: string
  description: string
  icon: MilestoneIconKey
  accent: string
  technologies: string[]
  outcomes: string[]
  prerequisites: string[]
  resources: Resource[]
  topics: Topic[]
  extras?: { title: string; body: string; items?: string[] }[]
}

export interface Project {
  id: string
  title: string
  level: Level
  summary: string
  problem: string
  architecture: string[]
  tech: string[]
  steps: string[]
  output: string
  skills: string[]
  reference?: Resource
  capstone?: boolean
}

export interface GlossaryTerm {
  term: string
  definition: string
  related: string[]
  category: string
}

export interface ResourceHubItem extends Resource {
  category: string
  tags: string[]
  free: boolean
  description: string
}
