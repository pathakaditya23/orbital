import type { LucideIcon } from 'lucide-react'

interface ConfidenceBadgeProps {
  confidence: number
}

const getConfidenceColor = (confidence: number) => {
  if (confidence >= 85) return 'bg-green-500/10 text-green-300 border-green-500/20'
  if (confidence >= 70) return 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20'
  return 'bg-red-500/10 text-red-300 border-red-500/20'
}

export function ConfidenceBadge({ confidence }: ConfidenceBadgeProps) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getConfidenceColor(confidence)}`}>
      {confidence}%
    </span>
  )
}

interface StatusBadgeProps {
  status: 'verified' | 'needs_review' | 'pending'
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants = {
    verified: 'bg-green-500/10 text-green-300 border-green-500/20',
    needs_review: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
    pending: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
  }

  const labels = {
    verified: 'Verified',
    needs_review: 'Needs Review',
    pending: 'Pending',
  }

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${variants[status]}`}>
      {labels[status]}
    </span>
  )
}

interface ImportMethodCardProps {
  title: string
  description: string
  icon: LucideIcon
  comingSoon?: boolean
  onClick?: () => void
}

export function ImportMethodCard({ title, description, icon: Icon, comingSoon, onClick }: ImportMethodCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={comingSoon}
      className="group relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8 text-left transition duration-300 hover:-translate-y-1 hover:border-sky-400/20 hover:bg-[rgba(79,141,255,0.12)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
    >
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300 transition group-hover:bg-sky-500/20">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>

      {comingSoon && (
        <div className="mt-6 inline-flex rounded-full border border-slate-500/20 bg-slate-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Coming Soon
        </div>
      )}
    </button>
  )
}
