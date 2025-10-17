import { type TeamMember } from '@/shared/types/team'

// Images
import oksanaImg from '@/shared/assets/images/team/oksana.png'
import slavaImg from '@/shared/assets/images/team/slava.png'
import irynaPetrenkoImg from '@/shared/assets/images/team/iryna-petrenko.png'
import mariaImg from '@/shared/assets/images/team/maria.png'
import riccardoImg from '@/shared/assets/images/team/riccardo.png'
import viktoriiImg from '@/shared/assets/images/team/viktoriia.png'
import irynaRadchyshynImg from '@/shared/assets/images/team/iryna-radchyshyn.png'

/**
 * Mock data for team members
 * В майбутньому це буде замінено на дані з backend API
 */
export const teamMembersData: TeamMember[] = [
  {
    id: 1,
    nameKey: 'oksana.name',
    positionKey: 'oksana.position',
    subtitleKey: 'oksana.subtitle',
    descriptionKey: 'oksana.description',
    specialtiesKey: 'oksana.specialties',
    image: oksanaImg,
    slug: 'oksana-savaryn',
  },
  {
    id: 2,
    nameKey: 'slava.name',
    positionKey: 'slava.position',
    subtitleKey: 'slava.subtitle',
    descriptionKey: 'slava.description',
    specialtiesKey: 'slava.specialties',
    image: slavaImg,
    slug: 'slava',
  },
  {
    id: 3,
    nameKey: 'irynaPetrenko.name',
    positionKey: 'irynaPetrenko.position',
    subtitleKey: 'irynaPetrenko.subtitle',
    descriptionKey: 'irynaPetrenko.description',
    specialtiesKey: 'irynaPetrenko.specialties',
    image: irynaPetrenkoImg,
    slug: 'iryna-petrenko',
  },
  {
    id: 4,
    nameKey: 'maria.name',
    positionKey: 'maria.position',
    subtitleKey: 'maria.subtitle',
    descriptionKey: 'maria.description',
    specialtiesKey: 'maria.specialties',
    image: mariaImg,
    slug: 'maria',
  },
  {
    id: 5,
    nameKey: 'riccardo.name',
    positionKey: 'riccardo.position',
    subtitleKey: 'riccardo.subtitle',
    descriptionKey: 'riccardo.description',
    specialtiesKey: 'riccardo.specialties',
    image: riccardoImg,
    slug: 'riccardo',
  },
  {
    id: 6,
    nameKey: 'viktoriia.name',
    positionKey: 'viktoriia.position',
    subtitleKey: 'viktoriia.subtitle',
    descriptionKey: 'viktoriia.description',
    specialtiesKey: 'viktoriia.specialties',
    image: viktoriiImg,
    slug: 'viktoriia',
  },
  {
    id: 7,
    nameKey: 'irynaRadchyshyn.name',
    positionKey: 'irynaRadchyshyn.position',
    subtitleKey: 'irynaRadchyshyn.subtitle',
    descriptionKey: 'irynaRadchyshyn.description',
    specialtiesKey: 'irynaRadchyshyn.specialties',
    image: irynaRadchyshynImg,
    slug: 'iryna-radchyshyn',
  },
]

