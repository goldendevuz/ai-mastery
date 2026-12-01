/** Belgi: geometrik "A" va "uchqun" nuqta. Favicon bilan bir xil shakl. */
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-accent" />
      <path
        d="M8.5 23.5 16 8.5l7.5 15"
        fill="none"
        className="stroke-accent-fg"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.5 18.5h9" className="stroke-accent-fg" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="24.5" cy="7.5" r="2" className="fill-info" />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-serif text-[1.2rem] font-semibold tracking-tight text-fg">AI Mastery</span>
    </span>
  )
}
