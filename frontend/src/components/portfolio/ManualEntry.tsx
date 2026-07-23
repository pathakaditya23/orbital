import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../ui/Button'
import type { Asset } from '../../types/portfolio'
import { cryptoAssets } from '../../types/portfolio'
import { validateAsset, validatePortfolioName } from '../../utils/portfolio'

interface ManualEntryProps {
  onConfirm: (name: string, assets: Asset[]) => void
  onCancel: () => void
}

export function ManualEntry({ onConfirm, onCancel }: ManualEntryProps) {
  const [portfolioName, setPortfolioName] = useState('')
  const [assets, setAssets] = useState<Partial<Asset>[]>([
    { id: 'temp_1', symbol: '', name: '', quantity: 0, averageBuyPrice: 0 },
  ])
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleAddAsset = () => {
    setAssets((prev) => [
      ...prev,
      { id: `temp_${Date.now()}`, symbol: '', name: '', quantity: 0, averageBuyPrice: 0 },
    ])
  }

  const handleRemoveAsset = (id: string | undefined) => {
    if (assets.length === 1) return
    setAssets((prev) => prev.filter((a) => a.id !== id))
  }

  const handleAssetChange = (id: string | undefined, field: string, value: string | number) => {
    setAssets((prev) =>
      prev.map((asset) => {
        if (asset.id === id) {
          if (field === 'symbol') {
            const selected = cryptoAssets.find((c) => c.symbol === value)
            return {
              ...asset,
              symbol: typeof value === 'string' ? value : '',
              name: selected?.name || (typeof value === 'string' ? value : ''),
            }
          }
          return { ...asset, [field]: field === 'symbol' ? String(value) : field === 'quantity' || field === 'averageBuyPrice' ? Number(value) : value }
        }
        return asset
      })
    )
  }

  const handleConfirm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!validatePortfolioName(portfolioName)) {
      newErrors.portfolioName = 'Portfolio name is required and must be less than 100 characters'
    }

    const validAssets: Asset[] = []
    assets.forEach((asset) => {
      const validation = validateAsset(asset)
      if (!validation.valid) {
        newErrors[`asset_${validAssets.length}`] = validation.errors[0]
      } else if (asset.symbol && asset.quantity && asset.averageBuyPrice !== undefined) {
        validAssets.push({
          id: `asset_${Date.now()}_${Math.random()}`,
          symbol: asset.symbol,
          name: asset.name || asset.symbol,
          quantity: asset.quantity,
          averageBuyPrice: asset.averageBuyPrice,
          confidence: 95,
          status: 'verified',
        })
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (validAssets.length === 0) {
      setErrors({ general: 'Please add at least one asset' })
      return
    }

    onConfirm(portfolioName, validAssets)
  }

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-white">Portfolio Name</label>
        <input
          type="text"
          value={portfolioName}
          onChange={(e) => {
            setPortfolioName(e.target.value)
            setErrors((prev) => ({ ...prev, portfolioName: '' }))
          }}
          placeholder="My Crypto Portfolio"
          className="mt-3 w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-white placeholder-slate-500 transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
        />
        {errors.portfolioName && <p className="mt-2 text-sm text-red-400">{errors.portfolioName}</p>}
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-white">Add Assets</h3>
        <div className="space-y-3">
          {assets.map((asset) => (
            <div key={asset.id} className="flex flex-col gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Asset</label>
                <select
                  value={asset.symbol || ''}
                  onChange={(e) => handleAssetChange(asset.id, 'symbol', e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[rgba(255,255,255,0.05)] px-3 py-2 text-white transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
                >
                  <option value="">Select an asset</option>
                  {cryptoAssets.map((crypto) => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.symbol} - {crypto.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Quantity</label>
                <input
                  type="number"
                  value={asset.quantity || ''}
                  onChange={(e) => handleAssetChange(asset.id, 'quantity', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  step="0.00000001"
                  min="0"
                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[rgba(255,255,255,0.05)] px-3 py-2 text-white placeholder-slate-600 transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
                />
              </div>

              <div className="flex-1">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Avg Buy Price</label>
                <input
                  type="number"
                  value={asset.averageBuyPrice || ''}
                  onChange={(e) => handleAssetChange(asset.id, 'averageBuyPrice', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[rgba(255,255,255,0.05)] px-3 py-2 text-white placeholder-slate-600 transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
                />
              </div>

              <button
                onClick={() => handleRemoveAsset(asset.id)}
                disabled={assets.length === 1}
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {errors[`asset_${0}`] && <p className="text-sm text-red-400">{errors[`asset_${0}`]}</p>}
      </div>

      <button
        onClick={handleAddAsset}
        className="flex items-center gap-2 rounded-lg border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/20"
      >
        <Plus className="h-4 w-4" />
        Add Asset
      </button>

      <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
        <button
          onClick={onCancel}
          className="rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          Cancel
        </button>
        <Button onClick={handleConfirm}>Analyze Portfolio</Button>
      </div>
    </div>
  )
}
