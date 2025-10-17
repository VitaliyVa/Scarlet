import { type StaticImageData } from 'next/image'

export enum ProductCategory {
  ALL = 'all',
  SHAMPOO_CONDITIONER = 'shampoo-conditioner',
  HAIR_MASQUE = 'hair-masque',
  HAIR_BRUSH = 'hair-brush',
  STYLING_PRODUCTS = 'styling-products',
  MENS_STYLING = 'mens-styling',
  OIL_LEAVE_IN = 'oil-leave-in',
}

export interface Product {
  id: string | number
  nameKey: string
  brandKey: string
  category: ProductCategory
  price: number
  currency: string
  inStock: boolean
  image: StaticImageData
  slug?: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

