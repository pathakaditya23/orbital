export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--surface)]/80 px-6 py-8 text-sm text-slate-400 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a>
          <a href="#documentation" className="transition hover:text-white">Documentation</a>
          <a href="#" className="transition hover:text-white">Privacy</a>
          <a href="#" className="transition hover:text-white">Contact</a>
        </div>
        <p className="text-slate-500">© ORBITAL</p>
      </div>
    </footer>
  )
}
