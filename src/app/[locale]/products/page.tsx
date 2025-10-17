import { ProductsPage } from '@/pagesComponent/products'
import { ProductsMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = ProductsMetadata

interface ProductsProps {
  params: Promise<{
    locale: Locale
  }>
}

export default async function Products({ params }: ProductsProps) {
  const { locale } = await params
  return <ProductsPage locale={locale} />
}

