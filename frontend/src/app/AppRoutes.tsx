import { Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import PortfolioWorkspacePage from '../pages/PortfolioWorkspacePage'
import IntelligenceDashboardPage from '../pages/IntelligenceDashboardPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/import" element={<PortfolioWorkspacePage />} />
      <Route path="/workspace/:portfolioId" element={<PortfolioWorkspacePage />} />
      <Route path="/dashboard/:portfolioId" element={<IntelligenceDashboardPage />} />
    </Routes>
  )
}
