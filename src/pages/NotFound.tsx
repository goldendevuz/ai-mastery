import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-5 py-28 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight">This page is not in the curriculum</h1>
      <p className="mt-4 leading-relaxed text-muted">The link may be old, or the lesson is not written yet. Pick a module from the sidebar.</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-[15px] font-semibold text-accent-fg hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  )
}
