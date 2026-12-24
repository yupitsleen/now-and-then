import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.tsx'
import { LOCATION, applyLocationColors } from './config/locations'

applyLocationColors(LOCATION)
document.title = `Then & Now: ${LOCATION.name.en}`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
