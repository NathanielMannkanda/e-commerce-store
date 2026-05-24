import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

interface SearchContextType {
  searchTerm: string

  setSearchTerm: (
    value: string
  ) => void
}

const SearchContext =
  createContext<SearchContextType | null>(null)

interface SearchProviderProps {
  children: ReactNode
}

export const SearchProvider = ({
  children,
}: SearchProviderProps) => {

  const [searchTerm, setSearchTerm] =
    useState('')

  return (
    <SearchContext.Provider
      value={{
        searchTerm,
        setSearchTerm,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

// eslint-disable-next-line
export const useSearch = () => {
  const context =
    useContext(SearchContext)

  if (!context) {
    throw new Error(
      'useSearch must be used within SearchProvider'
    )
  }

  return context
}