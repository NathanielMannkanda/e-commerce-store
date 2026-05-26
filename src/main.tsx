import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContect.tsx'
import './index.css'
import App from './App.tsx'
import React from 'react'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { SearchProvider } from './context/SearchContext.tsx'
import { OrdersProvider } from './context/OrdersContext.tsx'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <SearchProvider>
        <OrdersProvider>
          <CartProvider>
            <Toaster position="top-right" />
            <App />
          </CartProvider>
        </OrdersProvider>
      </SearchProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
