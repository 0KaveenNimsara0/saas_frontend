import App from '@/app/App'
import { appConfig } from '@/lib/config'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

document.title = `${appConfig.title} — React dashboard starter`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
