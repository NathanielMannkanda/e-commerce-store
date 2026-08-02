import { Link } from "react-router-dom";

import type { Product } from "../types/product";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  return(
    <>
      <Link to={`/product/${product.id}`}>
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:translate-y-1 h-full flex flex-col dark:bg-zinc-900">

          {/*Product Image*/}
          <div className="h-40 sm:h-56 flex items-center justify-center mb-4 sm:mb-6">
            <img 
              src={product.image}
              alt={product.title}
              className="h-full object-contain"
            />
          </div>

          {/*Product Info*/}
          <div className="flex flex-col flex-1">
            <span className="text-sm text-pink-500 font-medium capitalize mb-2 ">
              {product.category}
            </span>

            <h3 className="font-semibold text-lg text-zinc-800 line-clamp-2 mb-3 dark:text-white">
              {product.title}
            </h3>

            <div className="mt-auto"> 
              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-500">
                  ★
                </span>

                <span className="text-sm text-zinc-500">
                  {product.rating.rate} ({product.rating.count})
                </span>
              </div>

              <p className="text-2xl font-bold text-zinc-900">
                ${product.price}
              </p>
            </div>

          </div>

        </motion.article>
      </Link>
    </>
  )
}

export default ProductCard