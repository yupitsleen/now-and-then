import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.tsx'
import { CURRENT_GROUP, applyGroupColors } from './data/siteGroups'

applyGroupColors(CURRENT_GROUP)
document.title = `Then & Now: ${CURRENT_GROUP.name}`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
