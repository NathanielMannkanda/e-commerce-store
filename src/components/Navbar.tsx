import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContect'
import { useTheme } from '../context/ThemeContext'
import { useSearch } from '../context/SearchContext'

const Navbar = () => {
  const { cartItems } = useCart()
  const { darkMode, toggleDarkMode } = useTheme()
  const { searchTerm, setSearchTerm } = useSearch()

  return(
    <header className='bg-white dark:bg-zinc-900 shadow-sm border-b border-pink-100 dark:border-zinc-800'>
      <nav className='max-w-7xl mx-auto px-6 py-4  flex items-center justify-between gap-6'>

        {/*Logo*/}
        <Link 
          to="/"
          className='flex items-center'
        >
          <img 
            src="./cat-logo.png" 
            alt="cat-logo.png" 
            className='h-20 w-20'

          />
          <h1 className='text-2xl font-bold text-pink-500'>
            Kit-Kommerce
          </h1>
        </Link>

        {/*Search Bar*/}
        <div className='flex-1 max-w-2xl'>
          <input 
            type="text" 
            placeholder="Search products" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full px-4 py-2.5 rounded-full border border-pink-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:text-white' 
          />
        </div>

        {/*Orders Button*/}
        <Link
          to="/orders"
          className="px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-pink-200 dark:border-zinc-700 hover:bg-pink-100 dark:hover:bg-zinc-800 transition font-medium dark:text-white"
        >
          Orders
        </Link>

        {/* Cart Button */}
        <Link
          to="/cart"
          className='bg-pink-500 hover:bg-pink-600 transition text-white px-5 py-2.5 rounded-full font-medium'
        >
          Cart ({cartItems.length})
        </Link>

        {/*Theme changer */}
        <button
          onClick={toggleDarkMode}
          className="
            px-4
            py-2
            rounded-full
            h-12
            items-center
            justify-center
            bg-pink-100
            hover:bg-pink-200
            dark:bg-zinc-800
            dark:hover:bg-zinc-700
            transition
          "
        >
          {darkMode ? 
              <img 
                src='./sun-icon.png' 
                className='h-5 dark:invert'
              /> 
            :
             <img 
              src='./moon-icon.png' 
              className='h-5'
              />
            }
        </button>



      </nav>
    </header>
  )
}

export default Navbar