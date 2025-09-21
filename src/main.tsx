import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.scss'
import { RestaurantsPage } from './pages/RestaurantsPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RestaurantsPage />
  </StrictMode>,
)
