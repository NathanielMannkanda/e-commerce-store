import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContect.tsx'
import './index.css'
import App from './App.tsx'
import React from 'react'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { SearchProvider } from './context/SearchContext.tsx'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <SearchProvider>
        <CartProvider>
          <Toaster position="top-right" />
          <App />
        </CartProvider>
      </SearchProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
