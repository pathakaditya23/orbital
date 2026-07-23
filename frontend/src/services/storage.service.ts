import type { Portfolio } from '../types/portfolio'

const STORAGE_KEY_PREFIX = 'orbital_portfolio_'
const PORTFOLIOS_LIST_KEY = 'orbital_portfolios_list'

export const storageService = {
  /**
   * Save a portfolio to local storage
   */
  savePortfolio(portfolio: Portfolio): boolean {
    try {
      const key = `${STORAGE_KEY_PREFIX}${portfolio.id}`
      localStorage.setItem(key, JSON.stringify(portfolio))

      // Update portfolios list
      const portfolios = this.getPortfoliosList()
      if (!portfolios.includes(portfolio.id)) {
        portfolios.push(portfolio.id)
        localStorage.setItem(PORTFOLIOS_LIST_KEY, JSON.stringify(portfolios))
      }

      return true
    } catch (error) {
      console.error('Failed to save portfolio:', error)
      return false
    }
  },

  /**
   * Load a portfolio from local storage
   */
  loadPortfolio(portfolioId: string): Portfolio | null {
    try {
      const key = `${STORAGE_KEY_PREFIX}${portfolioId}`
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Failed to load portfolio:', error)
      return null
    }
  },

  /**
   * Load all portfolios
   */
  loadAllPortfolios(): Portfolio[] {
    const portfolios: Portfolio[] = []
    const ids = this.getPortfoliosList()

    ids.forEach((id) => {
      const portfolio = this.loadPortfolio(id)
      if (portfolio) portfolios.push(portfolio)
    })

    return portfolios
  },

  /**
   * Get list of portfolio IDs
   */
  getPortfoliosList(): string[] {
    try {
      const data = localStorage.getItem(PORTFOLIOS_LIST_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('Failed to get portfolios list:', error)
      return []
    }
  },

  /**
   * Delete a portfolio
   */
  deletePortfolio(portfolioId: string): boolean {
    try {
      const key = `${STORAGE_KEY_PREFIX}${portfolioId}`
      localStorage.removeItem(key)

      // Update portfolios list
      const portfolios = this.getPortfoliosList().filter((id) => id !== portfolioId)
      localStorage.setItem(PORTFOLIOS_LIST_KEY, JSON.stringify(portfolios))

      return true
    } catch (error) {
      console.error('Failed to delete portfolio:', error)
      return false
    }
  },

  /**
   * Clear all portfolios
   */
  clearAll(): boolean {
    try {
      const portfolios = this.getPortfoliosList()
      portfolios.forEach((id) => {
        const key = `${STORAGE_KEY_PREFIX}${id}`
        localStorage.removeItem(key)
      })
      localStorage.removeItem(PORTFOLIOS_LIST_KEY)
      return true
    } catch (error) {
      console.error('Failed to clear all portfolios:', error)
      return false
    }
  },

  /**
   * Check if storage is available
   */
  isAvailable(): boolean {
    try {
      const test = '__storage_test__'
      localStorage.setItem(test, test)
      localStorage.removeItem(test)
      return true
    } catch {
      return false
    }
  },
}
