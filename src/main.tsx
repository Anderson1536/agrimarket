
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Tipografía Inter
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'

// Estilos de AgriMarket
import './styles/variables.css'
import './styles/global.css'
import './styles/components.css'

// Componente principal
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

