import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fredoka/index.css'
import '@fontsource-variable/nunito/index.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/avatar.css'
import './styles/components.css'
import './styles/pages.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
