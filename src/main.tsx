import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WishListProvider } from './contexts/WishListProvider.tsx'
import { CartProvider } from './contexts/CartProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvider>
    <WishListProvider>
    <App />
    </WishListProvider>
    </CartProvider>
  </StrictMode>
)
