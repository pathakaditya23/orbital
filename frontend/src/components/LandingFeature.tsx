import type { LucideIcon } from 'lucide-react'

interface LandingFeatureProps {
  title: string
  description: string
  icon: LucideIcon
}

export function LandingFeature({ title, description, icon: Icon }: LandingFeatureProps) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-[var(--card)] p-8 transition duration-300 hover:-translate-y-1 hover:border-sky-400/20 hover:bg-[rgba(79,141,255,0.12)]">
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>
    </div>
  )
}
