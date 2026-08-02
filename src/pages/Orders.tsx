import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { useOrders } from "../context/OrdersContext";
import ConfirmModal from "../components/ConfirmModal";

const Orders = () => {
  const {
    orders,
    cancelOrder,
  } = useOrders()

  const [orderToCancel, setOrderToCancel] = useState<string | null>(null)

  return(
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 dark:text-white">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">
        Your Orders
      </h1>

      {orders.length === 0 ? (

        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-10 text-center">
          <p>
            No orders yet.
          </p>
        </div>
      ): (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-5 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm text-zinc-500">
                    Order ID
                  </p>

                  <h2 className="text-xl sm:text-2xl font-bold tracking-widest">
                    #{order.id}
                  </h2>
                </div>

                <div>
                  <p className="text-sm text-zinc-500">
                    Status
                  </p>

                  <p className="font-semibold">
                    {order.status}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-zinc-500">
                    Date
                  </p>

                  <p>
                    {order.date}
                  </p>
                </div>

              </div>

              <div className="space-y-3 mb-6">

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium">
                        {item.title}
                      </p>

                      <p className="text-sm text-zinc-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      ${(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>
                ))}

              </div>

              <div className="border-t border-pink-100 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
                <div>
                  <p className="text-sm text-zinc-500">
                    Total
                  </p>

                  <p className="text-2xl font-bold">
                    ${order.total.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => setOrderToCancel(order.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl transition w-full sm:w-auto"
                >
                    Cancel Order
                </button>

              </div>
              

            </motion.div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={orderToCancel !== null}
        title="Cancel This Order?"
        message={`This will remove order #${orderToCancel} from your tracked orders. This can't be undone.`}
        confirmLabel="Cancel Order"
        cancelLabel="Keep Order"
        danger
        onConfirm={() => {
          if (orderToCancel) {
            cancelOrder(orderToCancel)

            toast.error(
              'Order cancelled'
            )
          }

          setOrderToCancel(null)
        }}
        onCancel={() => setOrderToCancel(null)}
      />
    </section>
  )
}

export default Orders