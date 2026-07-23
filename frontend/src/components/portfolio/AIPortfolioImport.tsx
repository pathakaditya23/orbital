import { useState, useRef } from 'react'
import { Upload, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import type { Asset } from '../../types/portfolio'
import { validatePortfolioName } from '../../utils/portfolio'

interface AIPortfolioImportProps {
  onConfirm: (name: string, assets: Asset[]) => void
  onCancel: () => void
}

export function AIPortfolioImport({ onConfirm, onCancel }: AIPortfolioImportProps) {
  const [portfolioName, setPortfolioName] = useState('')
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedAssets, setExtractedAssets] = useState<Partial<Asset>[]>([])
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [step, setStep] = useState<'upload' | 'extracting' | 'review'>('upload')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const validTypes = ['image/png', 'image/jpeg', 'image/webp']
    if (!validTypes.includes(file.type)) {
      setErrors({ file: 'Please upload PNG, JPG, JPEG, or WEBP image' })
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors({ file: 'File size must be less than 10MB' })
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const imageData = event.target?.result as string
      setUploadedImage(imageData)
      setErrors({})
      setStep('extracting')
      simulateOCRExtraction()
    }
    reader.readAsDataURL(file)
  }

  const simulateOCRExtraction = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // PLACEHOLDER: Simulate OCR extraction with mock data
    const mockAssets: Partial<Asset>[] = [
      {
        id: `asset_${Date.now()}_1`,
        symbol: 'BTC',
        name: 'Bitcoin',
        quantity: 0.25,
        averageBuyPrice: 45000,
        confidence: 94,
        status: 'verified',
      },
      {
        id: `asset_${Date.now()}_2`,
        symbol: 'ETH',
        name: 'Ethereum',
        quantity: 3.5,
        averageBuyPrice: 2500,
        confidence: 91,
        status: 'verified',
      },
      {
        id: `asset_${Date.now()}_3`,
        symbol: 'SOL',
        name: 'Solana',
        quantity: 50,
        averageBuyPrice: 120,
        confidence: 72,
        status: 'needs_review',
      },
    ]

    setExtractedAssets(mockAssets)
    setStep('review')
  }

  const handleConfirm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!validatePortfolioName(portfolioName)) {
      newErrors.portfolioName = 'Portfolio name is required and must be less than 100 characters'
    }

    if (extractedAssets.length === 0) {
      newErrors.assets = 'No assets extracted'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const validAssets: Asset[] = extractedAssets
      .filter((asset) => asset.symbol && asset.quantity)
      .map((asset) => ({
        id: `asset_${Date.now()}_${Math.random()}`,
        symbol: asset.symbol!,
        name: asset.name || asset.symbol!,
        quantity: asset.quantity!,
        averageBuyPrice: asset.averageBuyPrice || 0,
        confidence: asset.confidence || 0,
        status: asset.status || 'pending',
      }))

    if (validAssets.length === 0) {
      setErrors({ assets: 'No valid assets found' })
      return
    }

    onConfirm(portfolioName, validAssets)
  }

  if (step === 'extracting') {
    return (
      <div className="space-y-8 text-center">
        <div>
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300">
            <Sparkles className="h-8 w-8 animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-white">Extracting Portfolio Data</h3>
          <p className="mt-2 text-sm text-slate-400">
            Our OCR engine is analyzing your portfolio screenshot. This typically takes a few seconds.
          </p>
        </div>

        <div className="space-y-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
            <div className="h-full w-3/4 animate-pulse bg-sky-500" />
          </div>
          <p className="text-xs text-slate-500">Processing image...</p>
        </div>
      </div>
    )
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
            placeholder="My AI-Imported Portfolio"
            className="mt-3 w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-white placeholder-slate-500 transition focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/20"
          />
          {errors.portfolioName && <p className="mt-2 text-sm text-red-400">{errors.portfolioName}</p>}
        </div>

        {uploadedImage && (
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-4">
            <img src={uploadedImage} alt="Portfolio" className="max-h-[200px] w-full rounded-lg object-contain" />
          </div>
        )}

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white">Extracted Assets</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-slate-300">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="px-4 py-3 text-left font-semibold text-white">Asset</th>
                  <th className="px-4 py-3 text-left font-semibold text-white">Quantity</th>
                  <th className="px-4 py-3 text-left font-semibold text-white">Avg Buy Price</th>
                  <th className="px-4 py-3 text-left font-semibold text-white">Confidence</th>
                  <th className="px-4 py-3 text-left font-semibold text-white">Status</th>
                </tr>
              </thead>
              <tbody>
                {extractedAssets.map((asset, index) => (
                  <tr key={index} className="border-b border-[var(--border)]">
                    <td className="px-4 py-3 font-semibold text-white">{asset.symbol}</td>
                    <td className="px-4 py-3">{asset.quantity?.toFixed(8)}</td>
                    <td className="px-4 py-3">${asset.averageBuyPrice?.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${
                          asset.confidence! >= 85
                            ? 'bg-green-500/10 text-green-300 border-green-500/20'
                            : asset.confidence! >= 70
                              ? 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20'
                              : 'bg-red-500/10 text-red-300 border-red-500/20'
                        }`}
                      >
                        {asset.confidence}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${
                          asset.status === 'verified'
                            ? 'bg-green-500/10 text-green-300 border-green-500/20'
                            : 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20'
                        }`}
                      >
                        {asset.status === 'verified' ? 'Verified' : 'Needs Review'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
          <button
            onClick={() => setStep('upload')}
            className="rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            Upload Different Image
          </button>
          <button
            onClick={onCancel}
            className="rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            Cancel
          </button>
          <Button onClick={handleConfirm}>Confirm Portfolio</Button>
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
        <h3 className="text-lg font-semibold text-white">Upload Portfolio Screenshot</h3>
        <p className="mt-2 text-sm text-slate-400">Click to browse or drag and drop your portfolio image</p>
        <p className="mt-3 text-xs text-slate-500">Upload a screenshot of your crypto portfolio. The platform will automatically detect supported assets, quantities and average purchase prices.</p>
        <p className="mt-2 text-xs text-slate-500">Supported: PNG, JPG, JPEG, WEBP (Max 10MB)</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileUpload}
        className="hidden"
      />

      {errors.file && <p className="text-sm text-red-400">{errors.file}</p>}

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
