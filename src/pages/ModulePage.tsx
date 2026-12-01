import { Link, useParams } from 'react-router'
import { ArrowRight, Check, ClipboardCheck, Lock } from 'lucide-react'
import { findModule, modules, pad, phaseOf } from '../data/curriculum'
import { ASSESSMENT, hasAssessment, isPublished, lessonId, moduleLessons, modulePublished } from '../lib/content'
import { useStore } from '../lib/store'
import { PageHeader, Panel, ProgressBar } from '../components/Page'
import NotFound from './NotFound'

export default function ModulePage() {
  const { moduleSlug } = useParams()
  const m = findModule(moduleSlug)
  const { done, quiz } = useStore()
  if (!m) return <NotFound />

  const phase = phaseOf(m)
  const published = modulePublished(m)
  const mine = moduleLessons(m)
  const completed = mine.filter((l) => done[l.id]).length
  const pct = mine.length ? (completed / mine.length) * 100 : 0
  const next = mine.find((l) => !done[l.id]) ?? mine[0]
  const nextModule = modules[m.n]
  const quizScore = quiz[lessonId(m.slug, ASSESSMENT)]
  const cta = completed === 0 ? 'Start module' : completed === mine.length ? 'Review module' : 'Continue'

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <nav className="mb-6 text-[13px] text-muted">
        <Link to="/roadmap" className="hover:text-accent">
          Roadmap
        </Link>
        <span className="mx-2 text-faint">/</span>
        <span>
          Phase {pad(phase.n)} · {phase.title}
        </span>
      </nav>

      <PageHeader eyebrow={`Module ${pad(m.n)} · ${phase.months}`} title={m.title} lede={m.blurb} />

      {published ? (
        <Panel className="mt-8 flex flex-wrap items-center gap-6 p-6">
          <div className="min-w-0 flex-1 basis-56">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-muted">Your progress</span>
              <span className="font-mono text-muted">
                {completed}/{mine.length}
              </span>
            </div>
            <div className="mt-3">
              <ProgressBar value={pct} label="Module progress" />
            </div>
          </div>
          {next && (
            <Link
              to={next.path}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-[15px] font-semibold text-accent-fg hover:opacity-90"
            >
              {cta} <ArrowRight size={16} />
            </Link>
          )}
        </Panel>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line p-6 leading-relaxed text-muted">
          <span className="font-semibold text-fg">Lessons for this module are being written.</span> The syllabus below
          shows what it will cover.
        </div>
      )}

      <h2 className="mb-3 mt-12 text-[13px] font-semibold tracking-wide text-muted">{published ? 'Lessons' : 'Syllabus'}</h2>
      <Panel className="overflow-hidden">
        <ol>
          {m.topics.map((t, i) => {
            const pub = isPublished(m.slug, t.slug)
            const isDone = done[lessonId(m.slug, t.slug)]
            const row = (
              <>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[11px] ${
                    isDone ? 'border-accent bg-accent text-accent-fg' : 'border-line text-faint'
                  }`}
                >
                  {isDone ? <Check size={13} /> : i + 1}
                </span>
                <span className={`flex-1 ${pub ? 'text-fg' : 'text-muted'}`}>{t.title}</span>
                {pub ? (
                  <ArrowRight size={15} className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                ) : (
                  <Lock size={13} className="text-faint" aria-label="Not published yet" />
                )}
              </>
            )
            return (
              <li key={t.slug} className="border-b border-line last:border-0">
                {pub ? (
                  <Link to={`/learn/${m.slug}/${t.slug}`} className="group flex items-center gap-4 px-5 py-3.5 hover:bg-sunken">
                    {row}
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 px-5 py-3.5">{row}</div>
                )}
              </li>
            )
          })}
        </ol>
      </Panel>

      {hasAssessment(m) && (
        <Link
          to={`/learn/${m.slug}/${ASSESSMENT}`}
          className="group mt-4 flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
            <ClipboardCheck size={19} />
          </span>
          <span className="flex-1">
            <span className="block font-medium group-hover:text-accent">Module quiz</span>
            <span className="block text-sm text-muted">
              {quizScore ? `Best score: ${quizScore.score}/${quizScore.total}` : 'Test yourself on everything in this module.'}
            </span>
          </span>
          <ArrowRight size={16} className="text-faint group-hover:text-accent" />
        </Link>
      )}

      {nextModule && (
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-sm text-muted">Up next</p>
          <Link to={`/learn/${nextModule.slug}`} className="group inline-flex items-center gap-2 font-medium hover:text-accent">
            {pad(nextModule.n)} · {nextModule.title} <ArrowRight size={15} className="text-faint group-hover:text-accent" />
          </Link>
        </div>
      )}
    </div>
  )
}
