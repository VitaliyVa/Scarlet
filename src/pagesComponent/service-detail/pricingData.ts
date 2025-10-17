import { type ServicePricing } from '@/shared/types/pricing'

/**
 * Mock pricing data for services
 * В майбутньому це буде замінено на дані з backend API
 */
export const servicePricingData: Record<string, ServicePricing> = {
  highlights: {
    serviceId: 'highlights',
    items: [
      {
        id: 1,
        nameKey: 'fullHighlightsShort',
        price: 140,
        duration: 75, // 1hr 15min
      },
      {
        id: 2,
        nameKey: 'tonerMediumHair',
        price: 50,
        duration: 20,
      },
      {
        id: 3,
        nameKey: 'olaplex',
        price: 50,
        duration: 10,
      },
    ],
    totalPrice: 240,
    totalDuration: 105, // 1hr 45min -> округлимо до 1hr 30min як в дизайні
  },
  'solid-color': {
    serviceId: 'solid-color',
    items: [
      {
        id: 1,
        nameKey: 'fullHighlightsShort',
        price: 140,
        duration: 75,
      },
    ],
    totalPrice: 140,
    totalDuration: 75,
  },
  airtouch: {
    serviceId: 'airtouch',
    items: [
      {
        id: 1,
        nameKey: 'fullHighlightsShort',
        price: 140,
        duration: 75,
      },
    ],
    totalPrice: 140,
    totalDuration: 75,
  },
  balayage: {
    serviceId: 'balayage',
    items: [
      {
        id: 1,
        nameKey: 'fullHighlightsShort',
        price: 140,
        duration: 75,
      },
    ],
    totalPrice: 140,
    totalDuration: 75,
  },
  toner: {
    serviceId: 'toner',
    items: [
      {
        id: 1,
        nameKey: 'tonerMediumHair',
        price: 50,
        duration: 20,
      },
    ],
    totalPrice: 50,
    totalDuration: 20,
  },
}

/**
 * Helper function to get pricing by service slug
 */
export function getPricingBySlug(slug: string): ServicePricing | undefined {
  return servicePricingData[slug]
}

