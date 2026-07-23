import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Edit2, TrendingUp, TrendingDown, PieChart as PieChartIcon, Activity } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { NavBar } from '../components/NavBar'
import { Footer } from '../components/Footer'
import { Button } from '../components/ui/Button'
import { portfolioService } from '../services/portfolio.service'
import type { Portfolio } from '../types/portfolio'

const COLORS = ['#0EA5E9', '#06B6D4', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#EF4444', '#3B82F6']

export default function IntelligenceDashboardPage() {
  const navigate = useNavigate()
  const { portfolioId } = useParams<{ portfolioId: string }>()
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    if (!portfolioId) {
      navigate('/')
      return
    }

    const loadPortfolio = async () => {
      setIsLoading(true)
      try {
        const loaded = portfolioService.loadPortfolio(portfolioId)
        if (loaded) {
          const recalculated = await portfolioService.recalculatePortfolio(loaded)
          setPortfolio(recalculated)
        } else {
          navigate('/')
        }
      } catch (error) {
        console.error('Failed to load portfolio:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
  }, [portfolioId, navigate])

  const handleRefresh = async () => {
    if (!portfolio) return
    setRefreshing(true)
    try {
      const updated = await portfolioService.recalculatePortfolio(portfolio)
      setPortfolio(updated)
    } catch (error) {
      console.error('Failed to refresh portfolio:', error)
    } finally {
      setRefreshing(false)
    }
  }

  if (isLoading) {
    return (
      <div className="bg-[var(--bg)] text-white">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
          <div className="space-y-4">
            <div className="h-12 w-48 animate-pulse rounded-lg bg-slate-700" />
            <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-700" />
          </div>
        </main>
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="bg-[var(--bg)] text-white">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
          <p className="text-slate-400">Portfolio not found.</p>
          <Button onClick={() => navigate('/')}>Return Home</Button>
        </main>
      </div>
    )
  }

  const { summary } = portfolio
  const pnlColor = summary.unrealizedPnL >= 0 ? 'text-green-400' : 'text-red-400'

  // Prepare pie chart data
  const pieData = portfolio.assets
    .filter((a) => a.currentValue > 0)
    .map((asset) => ({
      name: `${asset.symbol} (${asset.allocation.toFixed(1)}%)`,
      value: asset.allocation,
    }))

  const lastUpdated = new Date(portfolio.summary.last_updated).toLocaleString()

  return (
    <div className="bg-[var(--bg)] text-white">
      <NavBar />
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              icon={Edit2}
              onClick={() => navigate(`/workspace/${portfolioId}`)}
            >
              Edit Portfolio
            </Button>
            <Button onClick={handleRefresh} disabled={refreshing}>
              {refreshing ? 'Refreshing...' : 'Refresh Data'}
            </Button>
          </div>
        </div>

        {/* Portfolio Header */}
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">{portfolio.name}</h1>
          <p className="text-sm text-slate-400">Last updated: {lastUpdated}</p>
        </div>

        {/* Portfolio Overview Cards */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Value */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Portfolio Value</p>
            <p className="mt-3 text-3xl font-semibold text-white">
              ${summary.currentValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className="mt-2 text-sm text-slate-400">{portfolio.assets.length} assets</p>
          </div>

          {/* Invested Capital */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Invested Capital</p>
            <p className="mt-3 text-3xl font-semibold text-white">
              ${summary.totalInvestment.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className="mt-2 text-sm text-slate-400">Initial investment</p>
          </div>

          {/* PnL */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Unrealized P&L</p>
            <p className={`mt-3 text-3xl font-semibold ${pnlColor}`}>
              ${summary.unrealizedPnL.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className={`mt-2 text-sm ${summary.unrealizedPnLPercentage >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {summary.unrealizedPnLPercentage.toFixed(2)}%
            </p>
          </div>

          {/* Average Return */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Avg Return</p>
            <p className={`mt-3 text-3xl font-semibold ${summary.avg_return >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {summary.avg_return.toFixed(2)}%
            </p>
            <p className="mt-2 text-sm text-slate-400">Across all assets</p>
          </div>
        </div>

        {/* Portfolio Allocation & Performance */}
        <div className="mb-12 grid gap-6 lg:grid-cols-2">
          {/* Allocation Pie Chart */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-sky-500/10 p-2 text-sky-300">
                <PieChartIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Portfolio Allocation</h3>
                <p className="text-sm text-slate-400">Distribution across holdings</p>
              </div>
            </div>

            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name }) => name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => `${(value as number).toFixed(1)}%`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-slate-400">No assets to display</div>
            )}
          </div>

          {/* Performance Metrics */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-sky-500/10 p-2 text-sky-300">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Portfolio Performance</h3>
                <p className="text-sm text-slate-400">Best and worst performers</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Best Performer */}
              {summary.best_performer && (
                <div className="rounded-[16px] border border-green-500/20 bg-green-500/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-300">Best Performer</p>
                      <p className="mt-1 font-semibold text-white">{summary.best_performer.name}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-green-400">
                        <TrendingUp className="h-4 w-4" />
                        <p className="font-semibold">{summary.best_performer.profitLossPercentage.toFixed(2)}%</p>
                      </div>
                      <p className="text-sm text-green-300">
                        ${summary.best_performer.profitLoss.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Worst Performer */}
              {summary.worst_performer && (
                <div className="rounded-[16px] border border-red-500/20 bg-red-500/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">Worst Performer</p>
                      <p className="mt-1 font-semibold text-white">{summary.worst_performer.name}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-red-400">
                        <TrendingDown className="h-4 w-4" />
                        <p className="font-semibold">{summary.worst_performer.profitLossPercentage.toFixed(2)}%</p>
                      </div>
                      <p className="text-sm text-red-300">
                        ${summary.worst_performer.profitLoss.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Largest Holding */}
              {summary.largest_holding && (
                <div className="rounded-[16px] border border-blue-500/20 bg-blue-500/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Largest Holding</p>
                      <p className="mt-1 font-semibold text-white">{summary.largest_holding.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-300">${summary.largest_holding.currentValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                      <p className="text-sm text-blue-300">{summary.largest_holding.allocation.toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Portfolio Holdings Table */}
        <div className="mb-12 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-8 overflow-x-auto">
          <h3 className="mb-6 text-lg font-semibold text-white">Portfolio Holdings</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left font-semibold text-slate-300">Asset</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-300">Quantity</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-300">Price</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-300">Value</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-300">P&L</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-300">Allocation</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.assets.map((asset) => (
                <tr key={asset.id} className="border-b border-[var(--border)]/50">
                  <td className="px-4 py-4">
                    <div className="font-semibold text-white">{asset.symbol}</div>
                    <div className="text-xs text-slate-400">{asset.name}</div>
                  </td>
                  <td className="px-4 py-4 text-right text-white">{asset.quantity.toFixed(8)}</td>
                  <td className="px-4 py-4 text-right text-white">
                    ${asset.currentPrice.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-white">
                    ${asset.currentValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </td>
                  <td className={`px-4 py-4 text-right font-semibold ${asset.profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {asset.profitLossPercentage >= 0 ? '+' : ''}
                    {asset.profitLossPercentage.toFixed(2)}%
                  </td>
                  <td className="px-4 py-4 text-right text-blue-300">{asset.allocation.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Future Sections (Placeholders) */}
        <div className="grid gap-6 sm:grid-cols-2">
          {['Risk Intelligence', 'Macro Intelligence', 'Institutional Technical Analysis', 'AI Decision Engine'].map((title) => (
            <div key={title} className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)]/50 p-8 text-center">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">Coming in future phases</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
