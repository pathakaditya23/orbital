import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './app/AppRoutes'
import './styles/globals.css'

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
