import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

import { useCart } from '../context/CartContect'

const Checkout = () => {

  const { cartItems } = useCart()

  const [loading, setLoading] =
    useState(false)

  const [orderPlaced, setOrderPlaced] =
    useState(false)

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  const handleCheckout = async (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    setLoading(true)

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    )

    setLoading(false)

    setOrderPlaced(true)

    toast.success('Order placed successfully!')
  }

  if (orderPlaced) {
    return (
      <section
        className="min-h-screen flex items-center justify-center px-6"
      >

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="bg-white dark:bg-zinc-900 p-12 rounded-3xl shadow-sm text-center max-w-lg w-full"
        >

          <div className="text-6xl mb-6">
            🎉
          </div>

          <h1
            className="text-4xl font-bold mb-4"
          >
            Order Confirmed
          </h1>

          <p
            className="text-zinc-500 dark:text-zinc-400
            "
          >
            Thank you for your purchase.
          </p>

        </motion.div>

      </section>
    )
  }

  return (
    <section
      className="max-w-7xl mx-auto px-6 py-10"
    >

      <h1
        className="text-4xl font-bold mb-10"
      >
        Checkout
      </h1>

      <div
        className="grid lg:grid-cols-2 gap-10"
      >

        {/* Form */}
        <motion.form
          initial={{
            opacity: 0,
            x: -20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          onSubmit={handleCheckout}
          className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-sm space-y-6 dark:text-white"
        >

          <div>
            <label className="block mb-2 dark:text-white">
              Full Name
            </label>

            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              required
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="block mb-2 dark:text-white">
              Address
            </label>

            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none dark:text-white"
            />
          </div>

          <div>
            <label className="block mb-2">
              Card Number
            </label>

            <input
              type="text"
              required
              placeholder="4242 4242 4242 4242"
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none
              "
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-2xl transition font-medium"
          >
            {loading
              ? 'Processing...'
              : 'Place Order'}
          </button>

        </motion.form>

        {/* Summary */}
        <motion.div
          initial={{
            opacity: 0,
            x: 20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-sm h-fit dark:text-white"
        >

          <h2
            className="text-2xl font-bold mb-6"
          >
            Order Summary
          </h2>

          <div className="space-y-4 mb-8">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex justify-between gap-4"
              >

                <div>

                  <h3 className="font-medium">
                    {item.title}
                  </h3>

                  <p
                    className="
                      text-sm
                      text-zinc-500
                    "
                  >
                    Qty: {item.quantity}
                  </p>

                </div>

                <p className="font-semibold">
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </p>

              </div>

            ))}

          </div>

          <div
            className="border-t border-pink-100 dark:border-zinc-800 pt-6 flex justify-between text-xl font-bold"
          >
            <span>Total</span>

            <span>
              ${totalPrice.toFixed(2)}
            </span>

          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default Checkout