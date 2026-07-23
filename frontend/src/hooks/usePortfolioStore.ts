import { useState } from 'react'
import type { Portfolio } from '../types/portfolio'

export function usePortfolioStore() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [currentPortfolio, setCurrentPortfolio] = useState<Portfolio | null>(null)

  const updatePortfolio = (portfolio: Portfolio) => {
    setCurrentPortfolio(portfolio)
    setPortfolios((prev) => prev.map((p) => (p.id === portfolio.id ? portfolio : p)))
  }

  const deletePortfolio = (id: string) => {
    setPortfolios((prev) => prev.filter((p) => p.id !== id))
    if (currentPortfolio?.id === id) {
      setCurrentPortfolio(null)
    }
  }

  return {
    portfolios,
    currentPortfolio,
    setCurrentPortfolio,
    updatePortfolio,
    deletePortfolio,
  }
}

