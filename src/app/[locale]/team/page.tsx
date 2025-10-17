import { TeamPage } from '@/pagesComponent/team'
import { TeamMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = TeamMetadata

interface TeamProps {
  params: Promise<{
    locale: Locale
  }>
}

export default async function Team({ params }: TeamProps) {
  const { locale } = await params
  return <TeamPage locale={locale} />
}

