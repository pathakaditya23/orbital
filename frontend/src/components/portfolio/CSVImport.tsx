import { useState, useRef } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '../ui/Button'
import type { Asset } from '../../types/portfolio'
import { parseCSV, validatePortfolioName } from '../../utils/portfolio'

interface CSVImportProps {
  onConfirm: (name: string, assets: Asset[]) => void
  onCancel: () => void
}

export function CSVImport({ onConfirm, onCancel }: CSVImportProps) {
  const [portfolioName, setPortfolioName] = useState('')
  const [parsedAssets, setParsedAssets] = useState<Partial<Asset>[]>([])
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [step, setStep] = useState<'upload' | 'review'>('upload')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.endsWith('.csv')) {
      setErrors({ file: 'Please upload a CSV file' })
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string

      try {
        const assets = parseCSV(content)
        if (assets.length === 0) {
          setErrors({ csv: 'No valid assets found in CSV. Please check the format.' })
          return
        }
        setParsedAssets(assets)
        setErrors({})
        setStep('review')
      } catch (err) {
        setErrors({ csv: `Failed to parse CSV: ${err instanceof Error ? err.message : 'Unknown error'}` })
      }
    }
    reader.readAsText(file)
  }

  const handleConfirm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!validatePortfolioName(portfolioName)) {
      newErrors.portfolioName = 'Portfolio name is required and must be less than 100 characters'
    }

    if (parsedAssets.length === 0) {
      newErrors.assets = 'No assets to import'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const validAssets: Asset[] = parsedAssets
      .filter((asset) => asset.symbol && asset.quantity)
      .map((asset) => ({
        id: `asset_${Date.now()}_${Math.random()}`,
        symbol: asset.symbol!,
        name: asset.name || asset.symbol!,
        quantity: asset.quantity!,
        averageBuyPrice: asset.averageBuyPrice || 0,
        confidence: asset.confidence || 80,
        status: 'verified',
      }))

    if (validAssets.length === 0) {
      setErrors({ assets: 'No valid assets found' })
      return
    }

    onConfirm(portfolioName, validAssets)
  }

  if (step === 'review') {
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
            placeholder="My Imported Portfolio"
            className="mt-3 w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-white placeholder-slate-500 transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
          />
          {errors.portfolioName && <p className="mt-2 text-sm text-red-400">{errors.portfolioName}</p>}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-slate-300">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left font-semibold text-white">Asset</th>
                <th className="px-4 py-3 text-left font-semibold text-white">Quantity</th>
                <th className="px-4 py-3 text-left font-semibold text-white">Avg Buy Price</th>
                <th className="px-4 py-3 text-left font-semibold text-white">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {parsedAssets.map((asset, index) => (
                <tr key={index} className="border-b border-[var(--border)]">
                  <td className="px-4 py-3">{asset.symbol}</td>
                  <td className="px-4 py-3">{asset.quantity?.toFixed(8)}</td>
                  <td className="px-4 py-3">${asset.averageBuyPrice?.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${asset.confidence! >= 85 ? 'bg-green-500/10 text-green-300 border-green-500/20' : 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20'}`}>
                      {asset.confidence}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
          <button
            onClick={() => setStep('upload')}
            className="rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            Back
          </button>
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

  return (
    <div className="space-y-8">
      <div
        onClick={() => fileInputRef.current?.click()}
        className="cursor-pointer rounded-[32px] border-2 border-dashed border-[var(--border)] bg-[var(--card)]/50 p-12 text-center transition hover:border-sky-400/50 hover:bg-[var(--card)]"
      >
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300">
          <Upload className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-semibold text-white">Upload CSV File</h3>
        <p className="mt-2 text-sm text-slate-400">Click to browse or drag and drop your portfolio CSV</p>
        <p className="mt-3 text-xs text-slate-500">Supported columns: symbol/asset, quantity/amount, price/cost</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="hidden"
      />

      {errors.file && <p className="text-sm text-red-400">{errors.file}</p>}
      {errors.csv && <p className="text-sm text-red-400">{errors.csv}</p>}

      <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
        <button
          onClick={onCancel}
          className="rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
