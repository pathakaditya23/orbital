import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Plus, Upload, Zap, FileText, Save } from 'lucide-react'
import { NavBar } from '../components/NavBar'
import { Footer } from '../components/Footer'
import { ImportMethodCard } from '../components/portfolio/PortfolioCommon'
import { ManualEntry } from '../components/portfolio/ManualEntry'
import { CSVImport } from '../components/portfolio/CSVImport'
import { AIPortfolioImport } from '../components/portfolio/AIPortfolioImport'
import { portfolioService } from '../services/portfolio.service'
import { Button } from '../components/ui/Button'
import type { Asset, Portfolio } from '../types/portfolio'

type ImportMethod = 'manual' | 'csv' | 'ai' | null

export default function PortfolioWorkspacePage() {
  const navigate = useNavigate()
  const { portfolioId } = useParams<{ portfolioId?: string }>()
  const [importMethod, setImportMethod] = useState<ImportMethod>(null)
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)

  // Load portfolio if editing existing one
  useEffect(() => {
    if (portfolioId) {
      const loaded = portfolioService.loadPortfolio(portfolioId)
      if (loaded) {
        setPortfolio(loaded)
      }
    }
  }, [portfolioId])

  const handleImportConfirm = async (name: string, assets: Asset[]) => {
    try {
      const newPortfolio = await portfolioService.createPortfolio(name, assets)
      navigate(`/dashboard/${newPortfolio.id}`)
    } catch (error) {
      console.error('Failed to create portfolio:', error)
    }
  }

  const handleCancel = () => {
    setImportMethod(null)
  }

  const handleBack = () => {
    if (importMethod) {
      setImportMethod(null)
    } else {
      navigate('/')
    }
  }

  // Show import method selection
  if (!importMethod && !portfolio) {
    return (
      <div className="bg-[var(--bg)] text-white">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
          <button
            onClick={handleBack}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">Portfolio Workspace</h1>
              <p className="text-lg text-slate-400">
                Add assets, manage holdings, and import your portfolio using multiple methods.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <ImportMethodCard
                title="Manual Entry"
                description="Add crypto assets one by one with custom quantities and prices."
                icon={Plus}
                onClick={() => setImportMethod('manual')}
              />
              <ImportMethodCard
                title="CSV Upload"
                description="Import portfolios from exchanges and portfolio trackers in CSV format."
                icon={Upload}
                onClick={() => setImportMethod('csv')}
              />
              <ImportMethodCard
                title="AI Portfolio Import"
                description="Upload screenshots of your crypto portfolio for automatic data extraction."
                icon={Zap}
                onClick={() => setImportMethod('ai')}
              />
              <ImportMethodCard
                title="PDF Statement"
                description="Import your exchange account statements and trading history."
                icon={FileText}
                comingSoon={true}
              />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Show import method
  if (importMethod) {
    return (
      <div className="bg-[var(--bg)] text-white">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
          <button
            onClick={handleBack}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>

          <div className="rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/95 p-10 shadow-[var(--shadow)] backdrop-blur-xl">
            <div className="mb-10">
              <h2 className="text-3xl font-semibold text-white">
                {importMethod === 'manual' && 'Manual Entry'}
                {importMethod === 'csv' && 'CSV Import'}
                {importMethod === 'ai' && 'AI Portfolio Import'}
              </h2>
              <p className="mt-2 text-slate-400">
                {importMethod === 'manual' && 'Add your crypto assets one by one.'}
                {importMethod === 'csv' && 'Upload a CSV file with your portfolio holdings.'}
                {importMethod === 'ai' && 'Upload a screenshot of your crypto portfolio.'}
              </p>
            </div>

            <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-8">
              {importMethod === 'manual' && (
                <ManualEntry onConfirm={handleImportConfirm} onCancel={handleCancel} />
              )}
              {importMethod === 'csv' && <CSVImport onConfirm={handleImportConfirm} onCancel={handleCancel} />}
              {importMethod === 'ai' && (
                <AIPortfolioImport onConfirm={handleImportConfirm} onCancel={handleCancel} />
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Show portfolio workspace (edit mode)
  if (portfolio) {
    return (
      <div className="bg-[var(--bg)] text-white">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
          <button
            onClick={() => navigate(`/dashboard/${portfolio.id}`)}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Dashboard
          </button>

          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">{portfolio.name}</h1>
              <p className="text-lg text-slate-400">{portfolio.assets.length} assets</p>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6">
                <h3 className="text-lg font-semibold text-white">Portfolio Assets</h3>
                <p className="mt-2 text-sm text-slate-400">Manage your holdings here.</p>
              </div>

              <div className="flex gap-3">
                <Button icon={Plus} onClick={() => navigate(`/workspace/${portfolio.id}/add`)}>
                  Add Asset
                </Button>
                <Button
                  variant="outline"
                  icon={Save}
                  onClick={() => navigate(`/dashboard/${portfolio.id}`)}
                >
                  View Dashboard
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return null
}
