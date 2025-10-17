import { type StaticImageData } from 'next/image'

export interface TeamMember {
  id: string | number
  nameKey: string
  positionKey: string
  subtitleKey?: string // Наприклад: "Sassoon-Trained Expert | 11+ Years Experience"
  descriptionKey: string
  specialtiesKey?: string
  image: StaticImageData
  slug?: string
}

