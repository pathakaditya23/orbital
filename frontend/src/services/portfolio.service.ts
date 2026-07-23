import type { Portfolio, PortfolioAsset, PortfolioSummary, Asset } from '../types/portfolio'
import { marketService } from './market.service'
import { storageService } from './storage.service'

/**
 * Generate a unique ID
 */
function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Calculate portfolio metrics
 */
function calculatePortfolioSummary(assets: PortfolioAsset[]): PortfolioSummary {
  if (assets.length === 0) {
    return {
      totalInvestment: 0,
      currentValue: 0,
      unrealizedPnL: 0,
      unrealizedPnLPercentage: 0,
      best_performer: null,
      worst_performer: null,
      largest_holding: null,
      avg_return: 0,
      last_updated: Date.now(),
    }
  }

  const totalInvestment = assets.reduce((sum, asset) => sum + asset.investedAmount, 0)
  const currentValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0)
  const unrealizedPnL = currentValue - totalInvestment
  const unrealizedPnLPercentage = totalInvestment > 0 ? (unrealizedPnL / totalInvestment) * 100 : 0

  // Sort assets by PnL percentage
  const sortedByPnL = [...assets].sort((a, b) => b.profitLossPercentage - a.profitLossPercentage)
  const best_performer = sortedByPnL[0] || null
  const worst_performer = sortedByPnL[sortedByPnL.length - 1] || null

  // Largest holding by value
  const largest_holding = assets.reduce((max, asset) =>
    asset.currentValue > max.currentValue ? asset : max
  )

  // Average return across all assets
  const avg_return =
    assets.length > 0
      ? assets.reduce((sum, asset) => sum + asset.profitLossPercentage, 0) / assets.length
      : 0

  return {
    totalInvestment,
    currentValue,
    unrealizedPnL,
    unrealizedPnLPercentage,
    best_performer,
    worst_performer,
    largest_holding,
    avg_return,
    last_updated: Date.now(),
  }
}

/**
 * Calculate individual asset metrics
 */
function calculateAssetMetrics(
  asset: PortfolioAsset,
  _currentPrice: number,
  totalValue: number
): PortfolioAsset {
  const investedAmount = asset.quantity * asset.averageBuyPrice
  const currentValue = asset.quantity * asset.currentPrice
  const profitLoss = currentValue - investedAmount
  const profitLossPercentage = investedAmount > 0 ? (profitLoss / investedAmount) * 100 : 0
  const allocation = totalValue > 0 ? (currentValue / totalValue) * 100 : 0
  const weight = allocation

  return {
    ...asset,
    investedAmount,
    currentValue,
    profitLoss,
    profitLossPercentage,
    allocation,
    weight,
    lastUpdated: Date.now(),
  }
}

export const portfolioService = {
  /**
   * Create a new portfolio from imported assets
   */
  async createPortfolio(name: string, importedAssets: Asset[]): Promise<Portfolio> {
    const portfolioId = generateId()

    // Resolve coin IDs and fetch market data
    const coinIds = importedAssets
      .map((asset) => marketService.getCoinIdBySymbol(asset.symbol))
      .filter(Boolean) as string[]

    const marketData = await marketService.getCoinsPrices(coinIds)
    const marketMap = new Map(marketData.map((m) => [m.symbol, m]))

    // Convert imported assets to portfolio assets
    const portfolioAssets: PortfolioAsset[] = importedAssets.map((asset) => {
      const market = marketMap.get(asset.symbol.toUpperCase())
      const currentPrice = market?.current_price || asset.currentPrice || 0

      return {
        id: generateId(),
        coinId: market?.id || asset.symbol.toLowerCase(),
        symbol: asset.symbol,
        name: asset.name,
        logo: market?.image || '',
        quantity: asset.quantity,
        averageBuyPrice: asset.averageBuyPrice,
        currentPrice,
        investedAmount: 0,
        currentValue: 0,
        profitLoss: 0,
        profitLossPercentage: 0,
        allocation: 0,
        weight: 0,
        lastUpdated: Date.now(),
        confidence: asset.confidence || 95,
        status: asset.status || 'verified',
      }
    })

    // Calculate total value for allocation percentages
    const totalValue = portfolioAssets.reduce((sum, asset) => sum + asset.quantity * asset.currentPrice, 0)

    // Calculate metrics for each asset
    const calculatedAssets = portfolioAssets.map((asset) =>
      calculateAssetMetrics(asset, asset.currentPrice, totalValue)
    )

    // Calculate portfolio summary
    const summary = calculatePortfolioSummary(calculatedAssets)

    const portfolio: Portfolio = {
      id: portfolioId,
      name,
      assets: calculatedAssets,
      summary,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    // Save to storage
    storageService.savePortfolio(portfolio)

    return portfolio
  },

  /**
   * Add an asset to a portfolio
   */
  async addAsset(
    portfolio: Portfolio,
    symbol: string,
    _name: string,
    quantity: number,
    averageBuyPrice: number
  ): Promise<Portfolio> {
    // Check for duplicates
    if (portfolio.assets.some((a) => a.symbol === symbol)) {
      throw new Error(`Asset ${symbol} already exists in portfolio`)
    }

    // Validate inputs
    if (quantity <= 0 || averageBuyPrice < 0) {
      throw new Error('Invalid quantity or price')
    }

    // Fetch market data
    const coinId = marketService.getCoinIdBySymbol(symbol)
    const market = coinId ? await marketService.getCoinPrice(coinId) : null

    if (!market) {
      throw new Error(`Could not fetch market data for ${symbol}`)
    }

    // Create new asset
    const newAsset: PortfolioAsset = {
      id: generateId(),
      coinId: market.id,
      symbol: market.symbol,
      name: market.name,
      logo: market.image,
      quantity,
      averageBuyPrice,
      currentPrice: market.current_price,
      investedAmount: 0,
      currentValue: 0,
      profitLoss: 0,
      profitLossPercentage: 0,
      allocation: 0,
      weight: 0,
      lastUpdated: Date.now(),
      confidence: 95,
      status: 'verified',
    }

    // Add to portfolio
    const updatedAssets = [...portfolio.assets, newAsset]
    return this.recalculatePortfolio({ ...portfolio, assets: updatedAssets })
  },

  /**
   * Remove an asset from a portfolio
   */
  async removeAsset(portfolio: Portfolio, assetId: string): Promise<Portfolio> {
    const updatedAssets = portfolio.assets.filter((a) => a.id !== assetId)
    return this.recalculatePortfolio({ ...portfolio, assets: updatedAssets })
  },

  /**
   * Update an asset in a portfolio
   */
  async updateAsset(
    portfolio: Portfolio,
    assetId: string,
    updates: Partial<PortfolioAsset>
  ): Promise<Portfolio> {
    const updatedAssets = portfolio.assets.map((asset) => {
      if (asset.id === assetId) {
        return { ...asset, ...updates, lastUpdated: Date.now() }
      }
      return asset
    })

    return this.recalculatePortfolio({ ...portfolio, assets: updatedAssets })
  },

  /**
   * Recalculate portfolio with current market data
   */
  async recalculatePortfolio(portfolio: Portfolio): Promise<Portfolio> {
    const coinIds = portfolio.assets.map((a) => a.coinId).filter(Boolean)
    const marketData = await marketService.getCoinsPrices(coinIds)
    const marketMap = new Map(marketData.map((m) => [m.id, m]))

    // Update prices and recalculate metrics
    const totalValue = portfolio.assets.reduce((sum, asset) => {
      const market = marketMap.get(asset.coinId)
      const currentPrice = market?.current_price || asset.currentPrice
      return sum + asset.quantity * currentPrice
    }, 0)

    const updatedAssets = portfolio.assets.map((asset) => {
      const market = marketMap.get(asset.coinId)
      const currentPrice = market?.current_price || asset.currentPrice

      return calculateAssetMetrics({ ...asset, currentPrice }, currentPrice, totalValue)
    })

    const summary = calculatePortfolioSummary(updatedAssets)

    const updatedPortfolio: Portfolio = {
      ...portfolio,
      assets: updatedAssets,
      summary,
      updatedAt: Date.now(),
    }

    storageService.savePortfolio(updatedPortfolio)
    return updatedPortfolio
  },

  /**
   * Save portfolio to storage
   */
  savePortfolio(portfolio: Portfolio): boolean {
    return storageService.savePortfolio(portfolio)
  },

  /**
   * Load portfolio from storage
   */
  loadPortfolio(portfolioId: string): Portfolio | null {
    return storageService.loadPortfolio(portfolioId)
  },

  /**
   * Load all portfolios
   */
  loadAllPortfolios(): Portfolio[] {
    return storageService.loadAllPortfolios()
  },

  /**
   * Delete portfolio from storage
   */
  deletePortfolio(portfolioId: string): boolean {
    return storageService.deletePortfolio(portfolioId)
  },
}
