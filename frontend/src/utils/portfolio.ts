import type { Asset } from '../types/portfolio'

export function parseCSV(csvContent: string): Partial<Asset>[] {
  const lines = csvContent.trim().split('\n')
  const headers = lines[0].toLowerCase().split(',').map((h) => h.trim())

  const symbolIndex = headers.findIndex(
    (h) => h.includes('symbol') || h.includes('coin') || h.includes('asset') || h.includes('ticker')
  )
  const quantityIndex = headers.findIndex(
    (h) => h.includes('quantity') || h.includes('amount') || h.includes('holdings') || h.includes('balance')
  )
  const priceIndex = headers.findIndex(
    (h) => h.includes('price') || h.includes('cost') || h.includes('entry') || h.includes('average')
  )

  const assets: Partial<Asset>[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const values = line.split(',').map((v) => v.trim())

    if (symbolIndex >= 0 && quantityIndex >= 0) {
      const symbol = values[symbolIndex]?.toUpperCase() || ''
      const quantity = parseFloat(values[quantityIndex] || '0')
      const averageBuyPrice = priceIndex >= 0 ? parseFloat(values[priceIndex] || '0') : 0

      if (symbol && quantity > 0) {
        assets.push({
          id: `asset_${Date.now()}_${Math.random()}`,
          symbol,
          name: symbol,
          quantity,
          averageBuyPrice,
          confidence: 85,
          status: 'verified',
        })
      }
    }
  }

  return assets
}

export function validateAsset(asset: Partial<Asset>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!asset.symbol || asset.symbol.trim() === '') {
    errors.push('Asset symbol is required')
  }

  if (!asset.quantity || asset.quantity <= 0) {
    errors.push('Quantity must be greater than 0')
  }

  if (asset.averageBuyPrice === undefined || asset.averageBuyPrice < 0) {
    errors.push('Average buy price must be valid')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export function validatePortfolioName(name: string): boolean {
  return name.trim().length > 0 && name.trim().length <= 100
}
