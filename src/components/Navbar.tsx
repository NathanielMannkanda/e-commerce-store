import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContect'
import { useTheme } from '../context/ThemeContext'
import { useSearch } from '../context/SearchContext'
import CartIcon from "../assets/shopping-cart.png"

const Navbar = () => {
  const { cartItems } = useCart()
  const { darkMode, toggleDarkMode } = useTheme()
  const { searchTerm, setSearchTerm } = useSearch()
  const [menuOpen, setMenuOpen] = useState(false)

  return(
    <header className='bg-white dark:bg-zinc-900 shadow-sm border-b border-pink-100 dark:border-zinc-800'>
      <nav className='max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4  flex items-center justify-between gap-2 sm:gap-6'>

        {/*Logo*/}
        <Link
          to="/"
          className='flex items-center min-w-0'
        >
          <img
            src="./cat-logo.png"
            alt="cat-logo.png"
            className='h-7 w-7 sm:h-7 sm:w-7 shrink-0'

          />
          <h1 className='text-base sm:text-2xl font-bold text-pink-500 truncate'>
            Kit-Kommerce
          </h1>
        </Link>

        {/*Search Bar*/}
        <div className='hidden md:block flex-1 max-w-2xl'>
          <input
            type="text"
            placeholder="Search products"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full px-4 py-2.5 rounded-full border border-pink-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:text-white'
          />
        </div>

        {/*Desktop Links*/}
        <div className='hidden md:flex items-center gap-4 shrink-0'>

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
            className='relative bg-pink-500 hover:bg-pink-600 transition text-white px-3 py-2 rounded-full font-medium text-sm whitespace-nowrap'
          >
            <img
              className='h-5 w-5'
              src={CartIcon}
              alt="Cart" />

            <span className='absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold bg-white text-pink-600 border border-pink-500 dark:bg-zinc-900 dark:text-white dark:border-zinc-700'>
              {cartItems.length}
            </span>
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

        </div>

        {/*Mobile Cart + Menu Toggle*/}
        <div className='flex md:hidden items-center gap-1.5 shrink-0'>
          <Link
            to="/cart"
            className='relative bg-pink-500 hover:bg-pink-600 transition text-white px-3 py-2 rounded-full font-medium text-sm whitespace-nowrap'
          >
            <img
              className='h-5 w-5'
              src={CartIcon}
              alt="Cart" />

            <span className='absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold bg-white text-pink-600 border border-pink-500 dark:bg-zinc-900 dark:text-white dark:border-zinc-700'>
              {cartItems.length}
            </span>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className='h-9 w-9 flex items-center justify-center rounded-full bg-pink-100 hover:bg-pink-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition shrink-0'
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className='h-5 w-5 dark:text-white'
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6l-12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

        </div>

      </nav>

      {/*Mobile Menu*/}
      {menuOpen && (
        <div className='md:hidden px-4 pb-4 space-y-3 border-t border-pink-100 dark:border-zinc-800 pt-4'>

          <input
            type="text"
            placeholder="Search products"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full px-4 py-2.5 rounded-full border border-pink-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:text-white'
          />

          <Link
            to="/orders"
            onClick={() => setMenuOpen(false)}
            className="block text-center px-4 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-pink-200 dark:border-zinc-700 hover:bg-pink-100 dark:hover:bg-zinc-800 transition font-medium dark:text-white"
          >
            Orders
          </Link>

          <button
            onClick={toggleDarkMode}
            className='w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-pink-100 hover:bg-pink-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition font-medium dark:text-white'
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
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>

        </div>
      )}
    </header>
  )
}

export default Navbar