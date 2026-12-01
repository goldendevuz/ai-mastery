import type { ReactNode } from 'react'

/** Barcha sahifalar uchun bir xil sarlavha: eyebrow, serif sarlavha, izoh va o'ng tomonda amallar. */
export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lede?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
      <div className="min-w-0 max-w-2xl">
        {eyebrow && <p className="text-[13px] font-medium tracking-wide text-accent">{eyebrow}</p>}
        <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] sm:text-5xl">{title}</h1>
        {lede && <p className="mt-4 text-[17px] leading-relaxed text-muted">{lede}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

/** Yuzada ko'rinadigan karta: sirt rangi, yengil chegara, yumshoq soya yo'q. */
export function Panel({ className = '', children }: { className?: string; children: ReactNode }) {
  return <section className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</section>
}

/** Bo'lim sarlavhasi (kichik, katta harfsiz, mavzuga mos). */
export function SectionTitle({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <h2 className="mb-3 mt-12 flex items-center gap-2 text-[13px] font-semibold tracking-wide text-muted first:mt-0">
      {icon}
      {children}
    </h2>
  )
}

/** Progress chizig'i: foiz qiymati 0..100. */
export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label={label}>
      <div className="h-1.5 overflow-hidden rounded-full bg-sunken">
        <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
