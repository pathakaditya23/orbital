import { ThemeToggle } from './ui/ThemeToggle'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#why' },
  { label: 'Documentation', href: '#documentation' },
  { label: 'GitHub', href: 'https://github.com', external: true },
]

export function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <a className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-white" href="#top">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
            O
          </div>
          ORBITAL
        </a>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              className="transition text-slate-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
