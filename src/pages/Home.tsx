import { useEffect, useState } from "react"

import type { Product } from "../types/product"
import { getAllProducts } from "../services/productService"

const Home = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try{
        const data = await getAllProducts()
        setProducts(data)
      }catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return(
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="mb-10">
        <h2 className="text-5xl font-bold text-zinc-800 mb-4">
          Discover Your Style
        </h2>

        <p className="text-zinc-500 text-lg">
          Shop trending products with elegant simplicity.
        </p>
      </div>

      {loading? (
        <p className="text-lg text-zinc-500">
          Loading producrs...
        </p>
      ): (
        <div className="text-zinc-600">
          Products loaded: {products.length}
        </div>
      )}

    </section>
  )
}

export default Home