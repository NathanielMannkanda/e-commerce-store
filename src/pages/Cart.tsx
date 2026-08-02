import { useCart } from "../context/CartContect"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuanitity,
    decreaseQuantity,
  } = useCart()

  const totalPrice = cartItems.reduce(
    (total, item) => 
      total + item.price * item.quantity,
    0
  )

  if (cartItems.length === 0) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-12 text-center shadow-sm">
          <h1 className="text-2xl sm:text-4xl font-bold mb-4">
            Your cart is empty
          </h1>

          <p className="text-zinc-500">
            Add some beautiful products to your cart.
          </p>

        </div>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-5xl mb-4 dark:text-white ">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/*Cart Item*/}
        <div className="lg:col-span-2 space-y-3">
          {cartItems.map((item) => (
            <motion.article
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              {/*Imgs*/}
              <div className="w-full h-40 sm:w-32 sm:h-32 shrink-0 mx-auto sm:mx-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/*Info*/}
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl font-semibold mb-3 dark:text-white">
                  {item.title}
                </h2>

                <p className="text-2xl font-bold text-pink-500 mb-5">
                  ${item.price}
                </p>

                {/*Quantity Controls*/}
                <div className="flex flex-wrap items-center gap-4 border-t-2 pt-2">
                  <button onClick={() => decreaseQuantity(item.id)}
                    className="w-10 h-10 rounded-full bg-pink-100 hover:bg-pink-200 transition">
                    -
                  </button>

                  <span className="text-lg font-medium dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuanitity(item.id)}
                    className="w-10 h-10 rounded-full bg-pink-100 hover:bg-pink-200 transition ">
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="sm:ml-6 text-red-500 hover:text-red-600">
                    Remove
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/*Summary*/}
        <aside className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-sm h-fit">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 dark:text-white">
            Order Summary
          </h2>

          <div className="flex justify-between mb-6">
            <span className="text-zinc-600 dark:text-white">
              Total
            </span>

            <span className="text-3xl font-bold dark:text-white">
              ${totalPrice.toFixed(2)}
            </span>

          </div>

          <Link
            to="/checkout"
            className="block text-center mt-6 bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-2xl transition font-medium">
            Proceed To Checkout
          </Link>

        </aside>

      </div>
    </section>


  )
}

export default Cart