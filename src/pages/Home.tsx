import { useEffect, useState } from "react"

import type { Product } from "../types/product"
import {
  getAllProducts,
  getCategories
} from "../services/productService"

import ProductCard from "../components/ProductCard"
import ProductSkeleton from "../components/ProductSkeleton"

const Home = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts()
        const categoryData = await getCategories()

        setCategories(categoryData)
        setProducts(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : product.category === selectedCategory

    const matchesSearch =
      product.title
        .toLowerCase()
        .includes(searchTerm.toLocaleLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* Filters */}
      <div
        className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center mb-10"
      >

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className=" w-full lg:max-w-md px-5 py-3 rounded-full border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 dark:bg-zinc-900 dark:text-white dark:border-zinc-700"
        />

        {/* Categories */}
        <div className="flex flex-wrap gap-3">

          <button
            onClick={() => setSelectedCategory('all')}
            className={`
              px-5 py-2 rounded-full transition

        ${selectedCategory === 'all'
                ? 'bg-pink-500 text-white '
                : 'bg-white hover:bg-pink-100 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-700'
              }
      `}
          >
            All
          </button>

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`
          px-5
          py-2
          rounded-full
          capitalize
          transition

          ${selectedCategory === category
                  ? 'bg-pink-500 text-white'
                  : 'bg-white hover:bg-pink-100 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-700'
                }
        `}
            >
              {category}
            </button>

          ))}

        </div>

      </div>

      {/* Loading */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      ) : (

        /* Products */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {filteredProducts.map((product) => (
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