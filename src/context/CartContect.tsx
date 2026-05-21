import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

import type { Product } from '../types/product'
import type { CartItem } from '../types/cart'

interface CartContextType {
  cartItems: CartItem[]

  addToCart: (product: Product) => void
}

const CartContext = createContext<CartContextType | null>(null)

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = ({
  children,
}: CartProviderProps) => {

  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = (product: Product) => {

    setCartItems((prevItems) => {

      const existingItem = prevItems.find(
        (item) => item.id === product.id
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity: 1,
        },
      ]
    })
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
// eslint-disable-next-line
export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error(
      'useCart must be used within CartProvider'
    )
  }

  return context
}

