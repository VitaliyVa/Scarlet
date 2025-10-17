'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef, useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { ProductCategory, type Product } from '@/shared/types/products'
import { getProductsByCategory } from './productsData'
import { type Locale } from '@/shared/config/i18n'
import { useTranslation } from '@/shared/lib/i18n/client'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

interface ProductsListSectionProps {
  locale: Locale
}

interface ProductCardProps {
  product: Product
  brandName: string
  productName: string
  inStockText: string
  outOfStockText: string
  buyNowText: string
}

function ProductCard({
  product,
  brandName,
  productName,
  inStockText,
  outOfStockText,
  buyNowText,
}: ProductCardProps) {
  return (
    <div className="flex w-full flex-col gap-4">
      {/* Product Image */}
      <div className="relative h-[288px] w-full overflow-hidden rounded-[6px] bg-[#b9b9b9]">
        <Image
          src={product.image}
          alt={productName}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      {/* Product Info */}
      <div className="flex w-full flex-col">
        <h3 className="font-radio-canada text-[24px] font-medium leading-normal text-dark">
          {brandName}
        </h3>
        <p className="font-inter text-[14px] font-normal leading-normal text-dark">
          {productName}
        </p>
      </div>

      {/* Price and Stock */}
      <div className="flex w-full items-center justify-between">
        <p className="font-radio-canada text-[30px] font-medium leading-normal text-dark">
          {product.price} {product.currency}
        </p>
        <p className="font-radio-canada text-[14px] font-normal leading-normal text-dark">
          {product.inStock ? inStockText : outOfStockText}
        </p>
      </div>

      {/* Buy Button */}
      <Button
        variant="secondary"
        className="w-full rounded-[40px] border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark"
      >
        {buyNowText}
      </Button>
    </div>
  )
}

export function ProductsListSection({ locale }: ProductsListSectionProps) {
  const { t } = useTranslation(locale, 'products')
  const swiperRef = useRef<SwiperType | null>(null)
  
  const [activeCategory, setActiveCategory] = useState<ProductCategory>(ProductCategory.ALL)
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 12

  const categories = [
    { key: ProductCategory.ALL, label: t('categories.all') },
    { key: ProductCategory.SHAMPOO_CONDITIONER, label: t('categories.shampooConditioner') },
    { key: ProductCategory.HAIR_MASQUE, label: t('categories.hairMasque') },
    { key: ProductCategory.HAIR_BRUSH, label: t('categories.hairBrush') },
    { key: ProductCategory.STYLING_PRODUCTS, label: t('categories.stylingProducts') },
    { key: ProductCategory.MENS_STYLING, label: t('categories.mensStyling') },
    { key: ProductCategory.OIL_LEAVE_IN, label: t('categories.oilLeaveIn') },
  ]

  const { products, totalPages } = getProductsByCategory(activeCategory, currentPage, perPage)
  const showSlider = categories.length > 7

  const handleCategoryChange = (category: ProductCategory) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      // Scroll to top of products section
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <Section className="relative bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      {/* Decorative background - optional */}
     

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-[60px]">
          {/* Categories - Conditional Slider or Flex */}
          {showSlider ? (
            <div className="relative">
              {/* Navigation Buttons - only on large screens */}
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute -left-12 top-1/2 z-10 hidden -translate-y-1/2 text-dark transition-opacity hover:opacity-70 lg:block"
                aria-label="Previous category"
              >
                <ArrowLeft className="h-[42px] w-[42px]" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute -right-12 top-1/2 z-10 hidden -translate-y-1/2 text-dark transition-opacity hover:opacity-70 lg:block"
                aria-label="Next category"
              >
                <ArrowRight className="h-[42px] w-[42px]" />
              </button>

              {/* Categories Swiper */}
              <Swiper
                modules={[Navigation]}
                spaceBetween={42}
                slidesPerView="auto"
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                }}
                breakpoints={{
                  320: {
                    spaceBetween: 24,
                  },
                  768: {
                    spaceBetween: 32,
                  },
                  1024: {
                    spaceBetween: 42,
                  },
                }}
                className="w-full"
              >
                {categories.map((category) => (
                  <SwiperSlide key={category.key} style={{ width: 'auto' }}>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange(category.key)}
                      className={cn(
                        'flex flex-col gap-1.5 border-b-[1px] border-solid px-0 py-1.5 transition-colors duration-300',
                        activeCategory === category.key
                          ? 'border-goldBase text-goldBase'
                          : 'border-transparent text-dark hover:text-goldBase/70',
                      )}
                    >
                      <p className="whitespace-nowrap font-radio-canada text-[16px] font-normal leading-normal">
                        {category.label}
                      </p>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ) : (
            <>
              {/* Simple flex layout for 7 or fewer categories (only on desktop) */}
              <div className="hidden lg:block">
                <div className="flex items-center justify-center gap-[42px]">
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      type="button"
                      onClick={() => handleCategoryChange(category.key)}
                      className={cn(
                        'flex flex-col gap-1.5 border-b-[1px] border-solid px-0 py-1.5 transition-colors duration-300',
                        activeCategory === category.key
                          ? 'border-goldBase text-goldBase'
                          : 'border-transparent text-dark hover:text-goldBase/70',
                      )}
                    >
                      <p className="whitespace-nowrap font-radio-canada text-[16px] font-normal leading-normal">
                        {category.label}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
              {/* Mobile/Tablet - always use Swiper */}
              <div className="relative lg:hidden">
                <Swiper
                  modules={[Navigation]}
                  spaceBetween={24}
                  slidesPerView="auto"
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper
                  }}
                  breakpoints={{
                    640: {
                      spaceBetween: 32,
                    },
                  }}
                  className="w-full"
                >
                  {categories.map((category) => (
                    <SwiperSlide key={category.key} style={{ width: 'auto' }}>
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(category.key)}
                        className={cn(
                          'flex flex-col gap-1.5 border-b-[1px] border-solid px-0 py-1.5 transition-colors duration-300',
                          activeCategory === category.key
                            ? 'border-accent text-accent'
                            : 'border-transparent text-dark hover:text-accent/70',
                        )}
                      >
                        <p className="whitespace-nowrap font-radio-canada text-[16px] font-normal leading-normal">
                          {category.label}
                        </p>
                      </button>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                brandName={t(`products.brands.${product.brandKey}`)}
                productName={t(`products.items.${product.nameKey}`)}
                inStockText={t('products.inStock')}
                outOfStockText={t('products.outOfStock')}
                buyNowText={t('products.buyNow')}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-[60px]">
              {/* Previous Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex h-[42px] w-[42px] rotate-180 scale-y-[-100%] items-center justify-center text-dark transition-opacity hover:opacity-70 disabled:opacity-30"
                aria-label="Previous page"
              >
                <ArrowRight className="h-full w-full" />
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-10">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={cn(
                      'font-radio-canada text-[24px] uppercase leading-normal transition-colors duration-300',
                      currentPage === page
                        ? 'bg-clip-text font-semibold'
                        : 'font-light text-dark hover:text-goldBase',
                    )}
                    style={
                      currentPage === page
                        ? {
                            background: 'var(--gold)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }
                        : undefined
                    }
                  >
                    {page}
                  </button>
                ))}
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex h-[42px] w-[42px] items-center justify-center text-dark transition-opacity hover:opacity-70 disabled:opacity-30"
                aria-label="Next page"
              >
                <ArrowRight className="h-full w-full" />
              </button>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}

