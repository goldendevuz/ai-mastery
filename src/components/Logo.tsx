/**
 * Belgi: kurs bosqichlari (uch ko'tariluvchi ustun) va AI "uchqun" nuqta.
 * Favicon bilan bir xil shakl — ikkalasi bir xil ko'rinadi.
 */
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-accent" />
      <rect x="6.5" y="18" width="5" height="7" rx="1.5" className="fill-accent-fg" opacity=".5" />
      <rect x="13.5" y="13" width="5" height="12" rx="1.5" className="fill-accent-fg" opacity=".75" />
      <rect x="20.5" y="8" width="5" height="17" rx="1.5" className="fill-accent-fg" />
      <circle cx="25.5" cy="5" r="2" className="fill-info" />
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
