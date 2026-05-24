import { 
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode, 
} from "react";

interface ThemeContextType {
  darkMode: boolean

  toggleDarkMode: () => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider = ({
  children, 
}: ThemeProviderProps) => {

  const [darkMode, setDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem('darkMode')

    return storedTheme === 'true'
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    }else {
      document.documentElement.classList.remove('dark')
    }

    localStorage.setItem(
      'darkMode',
      String(darkMode)
    )
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  return(
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line
export const useTheme = () => {
  const context = useContext(ThemeContext)

  if(!context) {
    throw new Error(
      'useTheme must be used within ThemeProvider'
    )
  }

  return context
}