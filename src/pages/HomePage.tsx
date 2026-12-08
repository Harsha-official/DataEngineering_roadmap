import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  FolderGit2,
  GraduationCap,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { Roadmap } from '../components/roadmap/Roadmap'
import { projects } from '../data/projects'
import { resources } from '../data/resources'
import { glossary } from '../data/glossary'

const features = [
  {
    icon: Target,
    title: 'Learn by building',
    body: 'Every milestone ends with practical exercises and portfolio projects, not just theory. You will ship pipelines, not just read about them.',
  },
  {
    icon: TrendingUp,
    title: 'Progress you can trust',
    body: 'Mark topics complete, keep a learning streak and resume instantly. Everything is stored locally so your journey survives page reloads.',
  },
  {
    icon: ShieldCheck,
    title: 'Resources that actually work',
    body: 'Official documentation, free courses and hands-on labs from Python, AWS, Databricks, Snowflake, dbt and more. No dead links or fake content.',
  },
]

export function HomePage() {
  return (
    <>
      <Hero />
      <Roadmap />

      <section className="py-10 sm:py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-accent/30"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3.5 font-display text-base font-semibold text-fg">
                    {feature.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {feature.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(139, 92, 246, 0.16), transparent 70%)',
              }}
              aria-hidden="true"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Keep the momentum
                </p>
                <h2 className="mt-2 max-w-xl font-display text-2xl font-semibold text-fg sm:text-3xl">
                  Turn the roadmap into a portfolio employers believe
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  Finish the fundamentals, then prove your skills with
                  production-shaped projects. Browse {projects.length} guided
                  projects, {resources.length} curated resources and{' '}
                  {glossary.length} glossary terms as you go.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    Explore Projects
                  </Link>
                  <Link
                    to="/progress"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-fg transition hover:border-accent/40 hover:bg-surface-2"
                  >
                    View My Progress
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-bg-soft/70 p-4">
                  <GraduationCap className="h-4 w-4 text-violet-500 dark:text-violet-300" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl font-bold text-fg">
                    {projects.length}
                  </p>
                  <p className="text-xs text-muted">Guided projects</p>
                </div>
                <div className="rounded-2xl border border-line bg-bg-soft/70 p-4">
                  <BookOpen className="h-4 w-4 text-cyan-500 dark:text-cyan-300" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl font-bold text-fg">
                    {resources.length}
                  </p>
                  <p className="text-xs text-muted">Curated resources</p>
                </div>
                <div className="rounded-2xl border border-line bg-bg-soft/70 p-4">
                  <Target className="h-4 w-4 text-emerald-500 dark:text-emerald-300" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl font-bold text-fg">
                    12
                  </p>
                  <p className="text-xs text-muted">Milestones</p>
                </div>
                <div className="rounded-2xl border border-line bg-bg-soft/70 p-4">
                  <ShieldCheck className="h-4 w-4 text-amber-500 dark:text-amber-300" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl font-bold text-fg">
                    {glossary.length}
                  </p>
                  <p className="text-xs text-muted">Glossary terms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
