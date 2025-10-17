export interface PricingItem {
  id: string | number
  nameKey: string
  price: number
  duration: number // в хвилинах
}

export interface ServicePricing {
  serviceId: string | number
  items: PricingItem[]
  totalPrice: number
  totalDuration: number // в хвилинах
}

