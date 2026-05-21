import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContect'

const Navbar = () => {
  const { cartItems } = useCart()

  return(
    <header className='bg-white shadow-sm border-b border-pink-100'>
      <nav className='max-w-7xl mx-auto px-6 py-4  flex items-center justify-between gap-6'>

        {/*Logo*/}
        <Link to="/">
          <h1 className='text-2xl font-bold text-pink-500'>
            Kit-Kommerce
          </h1>
        </Link>

        {/*Search Bar*/}
        <div className='flex-1 max-w-2xl'>
          <input 
            type="text" 
            placeholder="Search products" 
            className='w-full px-4 py-2.5 rounded-full border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300' 
          />
        </div>

        {/* Cart Button */}
        <Link
          to="/cart"
          className='bg-pink-500 hover:bg-pink-600 transition text-white px-5 py-2.5 rounded-full font-medium'
        >
          Cart ({cartItems.length})
        </Link>



      </nav>
    </header>
  )
}

export default Navbar