import type { LucideIcon } from 'lucide-react'

// Coin Database
export interface Coin {
  id: string
  symbol: string
  name: string
  logo: string
  market_rank: number
}

// Market Data from API
export interface MarketData {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap: number
  market_cap_rank: number
  total_volume: number
  last_updated: string
}

// Portfolio Asset - individual holding
export interface PortfolioAsset {
  id: string
  coinId: string
  symbol: string
  name: string
  logo: string
  quantity: number
  averageBuyPrice: number
  currentPrice: number
  investedAmount: number
  currentValue: number
  profitLoss: number
  profitLossPercentage: number
  allocation: number
  weight: number
  lastUpdated: number
  confidence?: number
  status?: 'verified' | 'needs_review' | 'pending' | 'rejected'
}

// Portfolio Summary - aggregated metrics
export interface PortfolioSummary {
  totalInvestment: number
  currentValue: number
  unrealizedPnL: number
  unrealizedPnLPercentage: number
  best_performer: PortfolioAsset | null
  worst_performer: PortfolioAsset | null
  largest_holding: PortfolioAsset | null
  avg_return: number
  last_updated: number
}

// Full Portfolio
export interface Portfolio {
  id: string
  name: string
  assets: PortfolioAsset[]
  summary: PortfolioSummary
  createdAt: number
  updatedAt: number
}

// Legacy Asset type for backward compatibility during import
export interface Asset {
  id: string
  symbol: string
  name: string
  quantity: number
  averageBuyPrice: number
  currentPrice?: number
  allocation?: number
  unrealizedPnL?: number
  weight?: number
  confidence?: number
  status: 'verified' | 'needs_review' | 'pending' | 'rejected'
}

export type ImportMethod = 'manual' | 'csv' | 'ai' | 'pdf'

export interface ImportMethodCard {
  title: string
  description: string
  icon: LucideIcon
}

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export const getConfidenceLevel = (confidence: number): ConfidenceLevel => {
  if (confidence >= 85) return 'high'
  if (confidence >= 70) return 'medium'
  return 'low'
}

export const cryptoAssets = [
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'XRP', name: 'Ripple' },
  { symbol: 'ADA', name: 'Cardano' },
  { symbol: 'DOGE', name: 'Dogecoin' },
  { symbol: 'AVAX', name: 'Avalanche' },
  { symbol: 'MATIC', name: 'Polygon' },
  { symbol: 'BNB', name: 'Binance Coin' },
  { symbol: 'LINK', name: 'Chainlink' },
  { symbol: 'DOT', name: 'Polkadot' },
  { symbol: 'LTC', name: 'Litecoin' },
  { symbol: 'BCH', name: 'Bitcoin Cash' },
  { symbol: 'ATOM', name: 'Cosmos' },
  { symbol: 'NEAR', name: 'Near Protocol' },
]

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
