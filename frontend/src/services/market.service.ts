import type { MarketData } from '../types/portfolio'
import coinsData from '../data/coins.json'

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3'
const CACHE_DURATION = 60000 // 1 minute

interface CacheEntry {
  data: MarketData
  timestamp: number
}

const cache = new Map<string, CacheEntry>()

const coinMap = new Map(coinsData.map((coin) => [coin.symbol.toUpperCase(), coin.id]))

export const marketService = {
  /**
   * Get market data for a single coin
   */
  async getCoinPrice(coinId: string): Promise<MarketData | null> {
    const cacheKey = `coin_${coinId}`
    const cached = cache.get(cacheKey)

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data
    }

    try {
      const response = await fetch(
        `${COINGECKO_API_BASE}/coins/${coinId}?localization=false&market_data=true&tickers=false&community_data=false&developer_data=false`
      )

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()

      const marketData: MarketData = {
        id: data.id,
        symbol: data.symbol.toUpperCase(),
        name: data.name,
        image: data.image?.large || '',
        current_price: data.market_data?.current_price?.usd || 0,
        price_change_24h: data.market_data?.price_change_24h_in_currency?.usd || 0,
        price_change_percentage_24h: data.market_data?.price_change_percentage_24h_in_currency?.usd || 0,
        market_cap: data.market_data?.market_cap?.usd || 0,
        market_cap_rank: data.market_cap_rank || 0,
        total_volume: data.market_data?.total_volume?.usd || 0,
        last_updated: new Date().toISOString(),
      }

      cache.set(cacheKey, { data: marketData, timestamp: Date.now() })
      return marketData
    } catch (error) {
      console.error(`Failed to fetch price for ${coinId}:`, error)
      return null
    }
  },

  /**
   * Get market data for multiple coins
   */
  async getCoinsPrices(coinIds: string[]): Promise<MarketData[]> {
    const uniqueIds = [...new Set(coinIds)]
    const results: MarketData[] = []

    // Fetch all coins in parallel
    const promises = uniqueIds.map((id) => this.getCoinPrice(id))
    const marketDataArray = await Promise.all(promises)

    marketDataArray.forEach((data) => {
      if (data) results.push(data)
    })

    return results
  },

  /**
   * Resolve symbol to coin ID
   */
  getCoinIdBySymbol(symbol: string): string | undefined {
    return coinMap.get(symbol.toUpperCase())
  },

  /**
   * Get all available coins
   */
  getAllCoins() {
    return coinsData
  },

  /**
   * Search coins by name or symbol
   */
  searchCoins(query: string) {
    const lowerQuery = query.toLowerCase()
    return coinsData.filter(
      (coin) =>
        coin.name.toLowerCase().includes(lowerQuery) ||
        coin.symbol.toLowerCase().includes(lowerQuery)
    )
  },

  /**
   * Clear cache
   */
  clearCache() {
    cache.clear()
  },
}
