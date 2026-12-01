import { Link } from 'react-router'
import { Check, Circle, CircleDot } from 'lucide-react'
import { pad, phases } from '../data/curriculum'
import { lessons, modulePublished } from '../lib/content'
import { useStore } from '../lib/store'
import { PageHeader, Panel, ProgressBar } from '../components/Page'

type Status = 'todo' | 'active' | 'done'

export default function Roadmap() {
  const { done } = useStore()
  const completed = lessons.filter((l) => done[l.id]).length
  const pct = lessons.length ? (completed / lessons.length) * 100 : 0

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow="Learning roadmap"
        title="The 18-month path"
        lede="Twelve phases, from a first Python program to AI systems in production. Phases overlap on purpose: start the next one while finishing the last."
      />

      <Panel className="mt-8 flex flex-wrap items-center gap-6 p-5">
        <div className="min-w-0 flex-1 basis-64">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted">Overall progress</span>
            <span className="font-mono text-muted">
              {completed}/{lessons.length} lessons
            </span>
          </div>
          <div className="mt-3">
            <ProgressBar value={pct} label="Overall progress" />
          </div>
        </div>
      </Panel>

      <ol className="mt-8 space-y-4">
        {phases.map((phase) => {
          const mine = lessons.filter((l) => l.module.phase === phase.n)
          const doneCount = mine.filter((l) => done[l.id]).length
          const status: Status = mine.length > 0 && doneCount === mine.length ? 'done' : doneCount > 0 ? 'active' : 'todo'
          return (
            <li key={phase.n}>
              <Panel className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-4">
                    <StatusIcon status={status} />
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-faint">
                        Phase {pad(phase.n)} · {phase.months}
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-normal leading-snug">{phase.title}</h2>
                      <p className="mt-2 max-w-2xl leading-relaxed text-muted">{phase.blurb}</p>
                    </div>
                  </div>
                  {mine.length > 0 && (
                    <p className="shrink-0 text-[13px] text-muted">
                      {doneCount}/{mine.length} lessons
                    </p>
                  )}
                </div>

                <ul className="mt-5 flex flex-wrap gap-2 pl-14">
                  {phase.modules.map((m) => (
                    <li key={m.slug}>
                      <Link
                        to={`/learn/${m.slug}`}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px] transition-colors hover:border-accent hover:text-accent ${
                          modulePublished(m) ? 'border-line bg-bg' : 'border-dashed border-line text-muted'
                        }`}
                      >
                        <span className="font-mono text-[11px] text-faint">{m.n}</span>
                        {m.title}
                        {!modulePublished(m) && <span className="text-[11px] text-faint">· soon</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Panel>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function StatusIcon({ status }: { status: Status }) {
  if (status === 'done')
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-accent-fg" aria-label="Completed">
        <Check size={16} />
      </span>
    )
  if (status === 'active')
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent" aria-label="In progress">
        <CircleDot size={16} />
      </span>
    )
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-faint" aria-label="Not started">
      <Circle size={16} />
    </span>
  )
}
