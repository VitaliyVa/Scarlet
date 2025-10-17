import { ServiceCategory, type Service } from '@/shared/types/services'

// Images
import serviceSolidColor from '@/shared/assets/images/services/service-solid-color.png'
import serviceHighlights from '@/shared/assets/images/services/service-highlights.png'
import serviceAirtouch from '@/shared/assets/images/services/service-airtouch.png'
import serviceBalayage from '@/shared/assets/images/services/service-balayage.png'
import serviceToner from '@/shared/assets/images/services/service-toner.png'

/**
 * Mock data for services
 * In the future, this will be replaced with data from backend API
 */
export const servicesData: Service[] = [
  {
    id: 1,
    nameKey: 'solidColor',
    descriptionKey: 'solidColorDesc',
    category: ServiceCategory.COLORING,
    image: serviceSolidColor,
    slug: 'solid-color',
  },
  {
    id: 2,
    nameKey: 'highlights',
    descriptionKey: 'highlightsDesc',
    category: ServiceCategory.COLORING,
    image: serviceHighlights,
    slug: 'highlights',
  },
  {
    id: 3,
    nameKey: 'airtouch',
    descriptionKey: 'airtouchDesc',
    category: ServiceCategory.COLORING,
    image: serviceAirtouch,
    slug: 'airtouch',
  },
  {
    id: 4,
    nameKey: 'balayage',
    descriptionKey: 'balayageDesc',
    category: ServiceCategory.COLORING,
    image: serviceBalayage,
    slug: 'balayage',
  },
  {
    id: 5,
    nameKey: 'toner',
    descriptionKey: 'tonerDesc',
    category: ServiceCategory.COLORING,
    image: serviceToner,
    slug: 'toner',
  },
]

/**
 * Helper function to filter services by category
 */
export function getServicesByCategory(category: ServiceCategory): Service[] {
  return servicesData.filter((service) => service.category === category)
}

