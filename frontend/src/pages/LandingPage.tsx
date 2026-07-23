import { useNavigate } from 'react-router-dom'
import { ArrowRight, FileText, Plus, Sparkles, TrendingUp, Wallet, Globe, ShieldCheck } from 'lucide-react'
import { Footer } from '../components/Footer'
import { LandingFeature } from '../components/LandingFeature'
import { NavBar } from '../components/NavBar'
import { Button } from '../components/ui/Button'

const supportedImports = ['PNG', 'JPG', 'PDF', 'CSV']

const capabilities = [
  {
    title: 'Portfolio Intelligence',
    description:
      'Analyze allocation, diversification, unrealized profit & loss, portfolio exposure, portfolio health and advanced risk metrics.',
    icon: Wallet,
  },
  {
    title: 'Macro Intelligence',
    description:
      'Monitor CPI, PPI, Federal Reserve decisions, DXY, M2 Liquidity, Bitcoin Dominance, ETF flows, funding rates and overall market sentiment.',
    icon: Globe,
  },
  {
    title: 'Institutional Technical Analysis',
    description:
      'Analyze markets using Smart Money Concepts (SMC), ICT methodology, liquidity sweeps, order blocks, fair value gaps, premium & discount arrays, Fibonacci confluence, BOS, CHoCH and multi-timeframe validation.',
    icon: TrendingUp,
  },
  {
    title: 'AI Decision Engine',
    description:
      'Receive AI-generated investment insights, accumulation zones, DCA opportunities, market timing guidance, portfolio optimization and risk assessment.',
    icon: Sparkles,
  },
]

const reasons = [
  'Institutional Market Structure',
  'Multi-Timeframe Analysis',
  'AI-Powered Insights',
  'Macro Economic Intelligence',
  'Portfolio Risk Analytics',
  'Unified Decision Support',
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div id="top" className="bg-[var(--bg)] text-white">
      <NavBar />
      <main className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-10 sm:px-8 lg:px-12">
          <section className="grid gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:items-center lg:gap-16">
            <div className="space-y-10">
              <div className="rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 shadow-[var(--shadow)] backdrop-blur-xl sm:p-10">
                <div className="space-y-6">
                  <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">AI-Powered Crypto Intelligence Platform</p>
                  <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                    ORBITAL
                  </h1>
                  <div className="space-y-6 text-base leading-8 text-slate-300 sm:text-lg">
                    <p>
                      Go beyond simple portfolio tracking.
                      ORBITAL combines portfolio intelligence, macroeconomic analysis, institutional market structure, Smart Money Concepts (SMC), ICT methodology, and AI-powered insights into one unified crypto intelligence platform.
                    </p>
                    <p className="text-slate-400">
                      Built for long-term investors, swing traders, and professional market participants.
                    </p>
                  </div>
                </div>

                <div className="mt-10 space-y-4">
                  <Button icon={Plus} className="min-w-[180px] shadow-[0_20px_60px_rgba(79,141,255,0.16)]" onClick={() => navigate('/import')}>
                    Analyze My Portfolio
                  </Button>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Supports:</p>
                    <div className="flex flex-wrap gap-2">
                      <div className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1 text-xs text-sky-300">Manual Entry</div>
                      <div className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1 text-xs text-sky-300">CSV Upload</div>
                      <div className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1 text-xs text-sky-300">AI Portfolio Import</div>
                      <div className="rounded-full border border-slate-600/30 bg-slate-600/10 px-3 py-1 text-xs text-slate-500">PDF Statements (Coming Soon)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.75fr_1fr]">
                <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--shadow)]">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded-3xl bg-sky-500/10 p-3 text-sky-300">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Supported Imports</p>
                      <p className="mt-3 text-sm text-slate-400">Upload the files you already use and get started with a single click.</p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {supportedImports.map((format) => (
                      <div key={format} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm uppercase tracking-[0.24em] text-sky-300">
                        {format}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--shadow)]">
                  <div className="flex items-center justify-between gap-4 text-slate-400">
                    <p className="text-xs uppercase tracking-[0.3em]">Preview</p>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-sky-300">
                      Future asset
                    </span>
                  </div>
                  <div className="mt-7 rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-8">
                    <div className="h-[260px] rounded-[28px] border border-dashed border-white/10 bg-[rgba(255,255,255,0.03)] p-6 text-slate-500">
                      <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-800 text-slate-400">
                          <Sparkles className="h-7 w-7" />
                        </div>
                        <p className="max-w-xs text-sm leading-6">
                          Placeholder for future portfolio intelligence and market visualization assets.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 shadow-[var(--shadow)] backdrop-blur-xl sm:p-10">
              <div className="flex flex-col gap-6">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-200">
                  <span className="rounded-full bg-sky-300/10 px-2 py-1 text-sky-200">Institutional focus</span>
                  <span>Signals built for professional market participants.</span>
                </div>
                <div className="rounded-[32px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Market site</p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">Premium intelligence, no clutter</h2>
                    </div>
                    <div className="rounded-3xl bg-sky-500/10 p-3 text-sky-300">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-3xl border border-white/10 bg-[var(--surface)]/80 p-4 text-sm text-slate-300">
                      <p className="font-semibold text-white">Modular market insights</p>
                      <p className="mt-2">Add portfolio intelligence, macro analysis, institutional signals, and AI insight modules when ready.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-[var(--surface)]/80 p-4 text-sm text-slate-300">
                      <p className="font-semibold text-white">Future-ready layout</p>
                      <p className="mt-2">Designed to hold analytics, documents, market structure, and institutional patterns without visible clutter.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="documentation" className="mt-20 space-y-8">
            <div className="space-y-4 text-center">
              <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">Platform Capabilities</p>
              <h2 className="mx-auto max-w-3xl text-4xl font-semibold text-white sm:text-5xl">Everything a serious crypto investor needs in one intelligent platform.</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {capabilities.map((item) => (
                <LandingFeature key={item.title} title={item.title} description={item.description} icon={item.icon} />
              ))}
            </div>
          </section>

          <section id="why" className="mt-20 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-6 rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/95 p-10 shadow-[var(--shadow)]">
              <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">Why ORBITAL?</p>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">Professional market intelligence designed for modern crypto investors.</h2>
              <p className="max-w-xl text-base leading-7 text-slate-400">
                ORBITAL brings institutional market structure, macro perspective, and AI-powered decisions together so investors can spot opportunity and manage risk with confidence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div key={reason} className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-6">
                  <p className="text-sm font-semibold text-white">{reason}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-[36px] border border-[var(--border)] bg-[var(--card)] p-10 shadow-[var(--shadow)]">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">Ready to Analyze Your Crypto Portfolio?</p>
                <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Upload your portfolio and receive professional-grade market intelligence powered by macroeconomics, institutional trading concepts, and artificial intelligence.</h2>
              </div>
              <div>
                <Button icon={ArrowRight} className="shadow-[0_20px_60px_rgba(79,141,255,0.16)]" onClick={() => navigate('/import')}>
                  Get Started
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
