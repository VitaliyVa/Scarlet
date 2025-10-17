import { type StaticImageData } from 'next/image'

export enum ServiceCategory {
  COLORING = 'coloring',
  HAIRCUT = 'haircut',
  BEAUTY = 'beauty',
  STYLING = 'styling',
}

export interface Service {
  id: string | number
  nameKey: string
  descriptionKey: string
  category: ServiceCategory
  image: StaticImageData
  slug?: string
}

