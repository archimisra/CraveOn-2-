import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.jsx'
import NotFound from './pages/NotFound.jsx'
import Account from './pages/Account.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import './index.css'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      {/* Dynamic route: recipe IDs are read from the URL inside App. */}
      <Route path="/recipe/:recipeId" element={<App />} />
      <Route path="/account" element={<Account />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <AppRouter />
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
