import { useEffect, useState } from "react"

import { useParams } from "react-router-dom"

import type { Product } from "../types/product"

import { getProductById } from "../services/productService"
import { useCart } from "../context/CartContect"

import { motion } from "framer-motion"


const ProductDetails = () => {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState<Product | null>(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return

        const data = await getProductById(id)

        setProduct(data)
      }catch(error){
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading){
    return(
    <div className="p-6 sm:p-10 text-lg text-zinc-500">
      Loading product...
    </div>
    )
  }

  if (!product){
    return(
    <div className="p-6 sm:p-10 text-lg text-zinc-500">
      Product not found
    </div>
    )
  }

  const safeProduct = product

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-zinc-900 rounded-3xl shadow-sm p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <img
            src={safeProduct.image}
            alt={safeProduct.title}
            className="h-64 sm:h-80 md:h-100 w-full object-contain"
          />
        </div>

        {/*Product info */}
        <div className="flex flex-col">
          <span className=" text-pink-500 font-medium capitalize mb-4">
            {safeProduct.category}
          </span>

          <h1 className="text-2xl sm:text-4xl font-bold text-zinc-800 dark:text-white mb-6">
            {safeProduct.title}
          </h1>

          {/*Rating*/}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-yellow-500 text-xl">
              ★
            </span>

            <span className="text-zinc-600 dark:text-zinc-400">
              {safeProduct.rating.rate}
              {' '}
              ({safeProduct.rating.count} reviews)
            </span>
          </div>

          {/*Price*/}
          <p className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-8">
            ${safeProduct.price}
          </p>

          {/*Description*/}
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10">
            {safeProduct.description}
          </p>

          {/* Add To Cart */}
          <button
            onClick={() => addToCart(safeProduct)}
            className="
              bg-pink-500
              hover:bg-pink-600
              transition
              text-white
              py-4
              rounded-2xl
              text-lg
              font-semibold
            "
          >
            Add To Cart
          </button>

        </div>
      </motion.div>
    </section>
  )
}

export default ProductDetails