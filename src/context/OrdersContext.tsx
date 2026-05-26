import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { Order } from '../types/order'
import type { CartItem } from '../types/cart'

interface OrdersContextType { 
  orders: Order[]

  createOrder: (
    items: CartItem[],
    total: number
  ) => string 

  cancelOrder: (id: string) => void 
}

const OrdersContext = createContext<OrdersContextType | null>(null)

interface OrdersProviderProps {
  children: ReactNode
}

export const OrdersProvider = ({
  children,
}: OrdersProviderProps) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const storedOrders =
    localStorage.getItem('orders')

    return storedOrders
    ? JSON.parse(storedOrders)
    : []
  })

  useEffect(() => {
    localStorage.setItem(
      'orders',
      JSON.stringify(orders)
    )
  }, [orders])

  const createOrder = (
    items: CartItem[],
    total: number
  ) => {
    
    const orderId =
      Math.random()
        .toString(36)
        .substring(2, 10)
        .toUpperCase()

    const statuses = [
      'Processing',
      'Shipped',
      'Delivered',
    ] as const 

    const randomStatus = 
      statuses[
        Math.floor(
          Math.random() * statuses.length
        )
      ]

    const newOrder: Order = {
      id: orderId,
      items,
      total,
      date: new Date().toLocaleDateString(),
      status: randomStatus,
    }

    setOrders((prev) => [
      newOrder,
      ...prev, 
    ])

    return orderId
  }

  const cancelOrder = (id: string) => {
    setOrders((prev) => 
      prev.filter((order) => order.id !== id)
    )
  }

  return(
    <OrdersContext.Provider
      value={{
        orders,
        createOrder,
        cancelOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

// eslint-disable-next-line
export const useOrders = () => {
  const context = useContext(OrdersContext)

  if(!context) {
    throw new Error(
      'useOrders must be used within OrdersProvider'
    )
  }

  return context
}