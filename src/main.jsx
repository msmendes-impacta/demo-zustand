import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// O StrictMode foi removido de propósito: em desenvolvimento ele renderiza
// cada componente duas vezes, o que distorceria os contadores de renderização
// usados para demonstrar as assinaturas seletivas do Zustand.
createRoot(document.getElementById('root')).render(<App />)
