import { Link } from 'react-router'
import { Bookmark, NotebookPen, X } from 'lucide-react'
import { lessons } from '../lib/content'
import { actions, useStore } from '../lib/store'
import { PageHeader, Panel, SectionTitle } from '../components/Page'

export default function Library() {
  const { bookmarks, notes, done } = useStore()
  const saved = lessons.filter((l) => bookmarks[l.id])
  const noted = lessons.filter((l) => notes[l.id])
  const completed = lessons.filter((l) => done[l.id]).length

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow="My library"
        title="Bookmarks and notes"
        lede={
          <>
            Stored in this browser only. You have completed{' '}
            <span className="font-medium text-fg">
              {completed} of {lessons.length}
            </span>{' '}
            published lessons.
          </>
        }
      />

      <SectionTitle icon={<Bookmark size={14} />}>Bookmarks</SectionTitle>
      {saved.length === 0 ? (
        <Empty>Bookmark a lesson to find it here later.</Empty>
      ) : (
        <Panel className="overflow-hidden">
          <ul>
            {saved.map((l) => (
              <li key={l.id} className="flex items-center border-b border-line last:border-0">
                <Link to={l.path} className="min-w-0 flex-1 px-5 py-4 hover:bg-sunken">
                  <span className="block truncate font-medium">{l.title}</span>
                  <span className="block text-sm text-muted">{l.module.title}</span>
                </Link>
                <button
                  onClick={() => actions.toggleBookmark(l.id)}
                  aria-label={`Remove bookmark for ${l.title}`}
                  className="mr-2 rounded-md p-2.5 text-faint hover:bg-sunken hover:text-danger"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <SectionTitle icon={<NotebookPen size={14} />}>Notes</SectionTitle>
      {noted.length === 0 ? (
        <Empty>Notes you write at the bottom of a lesson are collected here.</Empty>
      ) : (
        <ul className="space-y-3">
          {noted.map((l) => (
            <li key={l.id}>
              <Panel className="p-5">
                <Link to={l.path} className="font-medium hover:text-accent">
                  {l.title}
                </Link>
                <span className="ml-2 text-sm text-faint">{l.module.title}</span>
                <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-muted">{notes[l.id]}</p>
              </Panel>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-line px-5 py-10 text-center text-sm text-muted">{children}</p>
}
