import { ProductCategory, type Product } from '@/shared/types/products'
import productSample from '@/shared/assets/images/products/product-sample.png'

/**
 * Mock data for products
 * In the future, this will be replaced with data from backend API
 */
export const productsData: Product[] = [
  // Shampoo & Conditioner
  {
    id: 1,
    nameKey: 'oribeFoundationMist',
    brandKey: 'oribe',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 40,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-foundation-mist',
  },
  {
    id: 2,
    nameKey: 'olaplexBondShampoo',
    brandKey: 'olaplex',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 32,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-bond-shampoo',
  },
  {
    id: 3,
    nameKey: 'olaplexBondConditioner',
    brandKey: 'olaplex',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 32,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-bond-conditioner',
  },
  {
    id: 4,
    nameKey: 'kerastaseElixir',
    brandKey: 'kerastase',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 45,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'kerastase-elixir',
  },
  // Hair Masque
  {
    id: 5,
    nameKey: 'olaplexBondMasque',
    brandKey: 'olaplex',
    category: ProductCategory.HAIR_MASQUE,
    price: 38,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-bond-masque',
  },
  {
    id: 6,
    nameKey: 'kerastaseMasque',
    brandKey: 'kerastase',
    category: ProductCategory.HAIR_MASQUE,
    price: 52,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'kerastase-masque',
  },
  {
    id: 7,
    nameKey: 'oribeGoldLust',
    brandKey: 'oribe',
    category: ProductCategory.HAIR_MASQUE,
    price: 68,
    currency: 'CAD',
    inStock: false,
    image: productSample,
    slug: 'oribe-gold-lust',
  },
  {
    id: 8,
    nameKey: 'morocanOilMasque',
    brandKey: 'morocanoil',
    category: ProductCategory.HAIR_MASQUE,
    price: 44,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'morocanoil-masque',
  },
  // Styling Products
  {
    id: 9,
    nameKey: 'oribeSpray',
    brandKey: 'oribe',
    category: ProductCategory.STYLING_PRODUCTS,
    price: 35,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-spray',
  },
  {
    id: 10,
    nameKey: 'kerastaseSerum',
    brandKey: 'kerastase',
    category: ProductCategory.STYLING_PRODUCTS,
    price: 42,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'kerastase-serum',
  },
  {
    id: 11,
    nameKey: 'olaplexOil',
    brandKey: 'olaplex',
    category: ProductCategory.OIL_LEAVE_IN,
    price: 30,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-oil',
  },
  {
    id: 12,
    nameKey: 'morocanOil',
    brandKey: 'morocanoil',
    category: ProductCategory.OIL_LEAVE_IN,
    price: 48,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'morocanoil-oil',
  },
  // Additional products for pagination testing
  {
    id: 13,
    nameKey: 'oribeFoundationMist',
    brandKey: 'oribe',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 40,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-foundation-mist-2',
  },
  {
    id: 14,
    nameKey: 'olaplexBondShampoo',
    brandKey: 'olaplex',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 32,
    currency: 'CAD',
    inStock: false,
    image: productSample,
    slug: 'olaplex-bond-shampoo-2',
  },
  {
    id: 15,
    nameKey: 'kerastaseElixir',
    brandKey: 'kerastase',
    category: ProductCategory.STYLING_PRODUCTS,
    price: 45,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'kerastase-elixir-2',
  },
  {
    id: 16,
    nameKey: 'oribeSpray',
    brandKey: 'oribe',
    category: ProductCategory.STYLING_PRODUCTS,
    price: 35,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-spray-2',
  },
  {
    id: 17,
    nameKey: 'olaplexBondMasque',
    brandKey: 'olaplex',
    category: ProductCategory.HAIR_MASQUE,
    price: 38,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-bond-masque-2',
  },
  {
    id: 18,
    nameKey: 'morocanOilMasque',
    brandKey: 'morocanoil',
    category: ProductCategory.HAIR_MASQUE,
    price: 44,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'morocanoil-masque-2',
  },
  {
    id: 19,
    nameKey: 'oribeGoldLust',
    brandKey: 'oribe',
    category: ProductCategory.HAIR_MASQUE,
    price: 68,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-gold-lust-2',
  },
  {
    id: 20,
    nameKey: 'kerastaseMasque',
    brandKey: 'kerastase',
    category: ProductCategory.HAIR_MASQUE,
    price: 52,
    currency: 'CAD',
    inStock: false,
    image: productSample,
    slug: 'kerastase-masque-2',
  },
  {
    id: 21,
    nameKey: 'olaplexOil',
    brandKey: 'olaplex',
    category: ProductCategory.OIL_LEAVE_IN,
    price: 30,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-oil-2',
  },
  {
    id: 22,
    nameKey: 'kerastaseSerum',
    brandKey: 'kerastase',
    category: ProductCategory.STYLING_PRODUCTS,
    price: 42,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'kerastase-serum-2',
  },
  {
    id: 23,
    nameKey: 'oribeFoundationMist',
    brandKey: 'oribe',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 40,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'oribe-foundation-mist-3',
  },
  {
    id: 24,
    nameKey: 'olaplexBondConditioner',
    brandKey: 'olaplex',
    category: ProductCategory.SHAMPOO_CONDITIONER,
    price: 32,
    currency: 'CAD',
    inStock: true,
    image: productSample,
    slug: 'olaplex-bond-conditioner-2',
  },
]

/**
 * Helper function to filter products by category
 */
export function getProductsByCategory(
  category: ProductCategory,
  page: number = 1,
  perPage: number = 12,
): {
  products: Product[]
  total: number
  page: number
  perPage: number
  totalPages: number
} {
  const filtered =
    category === ProductCategory.ALL
      ? productsData
      : productsData.filter((product) => product.category === category)

  const total = filtered.length
  const totalPages = Math.ceil(total / perPage)
  const startIndex = (page - 1) * perPage
  const endIndex = startIndex + perPage
  const products = filtered.slice(startIndex, endIndex)

  return {
    products,
    total,
    page,
    perPage,
    totalPages,
  }
}

