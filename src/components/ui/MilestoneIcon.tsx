import {
  Cloud,
  Code2,
  Database,
  GitBranch,
  GitPullRequest,
  Layers,
  Radio,
  Rocket,
  Snowflake,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { MilestoneIconKey } from '../../types'

const icons: Record<MilestoneIconKey, LucideIcon> = {
  python: Code2,
  sql: Database,
  tools: GitBranch,
  fundamentals: Workflow,
  aws: Cloud,
  spark: Zap,
  airflow: Wind,
  kafka: Radio,
  databricks: Layers,
  snowflake: Snowflake,
  dbt: GitPullRequest,
  production: Rocket,
}

export function MilestoneIcon({
  icon,
  className = 'h-6 w-6',
}: {
  icon: MilestoneIconKey
  className?: string
}) {
  const Icon = icons[icon]
  return <Icon className={className} aria-hidden="true" />
}
