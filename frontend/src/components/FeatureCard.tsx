import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
}

export function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <article className="group overflow-hidden rounded-[32px] border border-white/10 bg-[var(--card)] p-8 transition hover:-translate-y-1 hover:border-sky-400/20 hover:bg-[rgba(79,141,255,0.08)] sm:p-10">
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300 transition group-hover:bg-sky-500/15">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>
    </article>
  )
}
