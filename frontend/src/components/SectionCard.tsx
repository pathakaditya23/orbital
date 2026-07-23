interface SectionCardProps {
  title: string
  description: string
}

export function SectionCard({ title, description }: SectionCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-surface/80 p-6 shadow-glow backdrop-blur-xl">
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm leading-6 text-slate-300">{description}</p>
    </div>
  )
}
