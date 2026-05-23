import type { Product } from '../types/product'

const BASE_URL = 'https://fakestoreapi.com'

export const getAllProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${BASE_URL}/products`)

  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }

  return response.json()
}

export const getProductById = async (
  id: string
): Promise<Product> => {
  const response = await fetch(
    `${BASE_URL}/products/${id}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch product')
  }

  return response.json()
}

export const getCategories = async (): Promise<string[]> => {
  const response = await fetch(
    `${BASE_URL}/products/categories`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch categories')
  }

  return response.json()
}
