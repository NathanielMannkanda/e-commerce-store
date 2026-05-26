import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { Product } from '../types/product'
import type { CartItem } from '../types/cart'
import toast from 'react-hot-toast'

interface CartContextType {
  cartItems: CartItem[]

  addToCart: (product: Product) => void

  removeFromCart: (id: number) => void

  increaseQuanitity: (id: number) => void

  decreaseQuantity: (id: number) => void

  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = ({
  children,
}: CartProviderProps) => {

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const storedCart = localStorage.getItem('cart')

    return storedCart
      ? JSON.parse(storedCart)
      : []
  })

  useEffect(() => {
    localStorage.setItem(
      'cart',
      JSON.stringify(cartItems)
    )
  }, [cartItems])

  const addToCart = (product: Product) => {

  const existingItem = cartItems.find(
    (item) => item.id === product.id
  )

  if (existingItem) {
    toast.success(`Updated ${product.title} quantity`)
  } else {
    toast.success(`${product.title} added to cart`)
  }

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

  const removeFromCart = (id: number) => {
    toast.error('Item removed from cart')

  setCartItems((prevItems) =>
    prevItems.filter((item) => item.id !== id)
  )
}

const increaseQuanitity = (id: number) => {
  setCartItems((prevItems) =>
    prevItems.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    )
  )
}

const decreaseQuantity = (id: number) => {
  setCartItems((prevItems) =>
    prevItems
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0)
  )
}

const clearCart = () => {
  setCartItems([])
}

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuanitity,
        decreaseQuantity,
        clearCart,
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

