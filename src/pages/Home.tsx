import { useEffect, useState } from "react"

import type { Product } from "../types/product"
import { getAllProducts } from "../services/productService"

import ProductCard from "../components/ProductCard"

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

      {/*Hero Section*/}
      <div className="bg-gradient-to-r from-pink-200 to-rose-100 rounded-3xl p-10 mb-12">
        <h2 className="text-5xl font-bold text-zinc-800 mb-4">
          Discover Your Style
        </h2>

        <p className="text-zinc-500 text-lg">
          Shop trending products with elegant simplicity.
        </p>
      </div>

      {/*Loading*/}
      {loading? (
        <p className="text-lg text-zinc-500">
          Loading products...
        </p>
      ): (
        //products
        <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
            />
          ))}
        </div>

      )}

    </section>
  )
}

export default Home